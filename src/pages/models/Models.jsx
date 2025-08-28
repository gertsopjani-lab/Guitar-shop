import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery, gql } from "@apollo/client";

const GET_BRAND_WITH_MODELS = gql`
  query GetBrandWithModels($id: ID!) {
    findUniqueBrand(id: $id) {
      id
      name
      models {
        id
        name
        type
        image
        price
      }
    }
  }
`;

export default function Models() {
  const { brandId } = useParams();
  const navigate = useNavigate();

  const { loading, error, data } = useQuery(GET_BRAND_WITH_MODELS, {
    variables: { id: brandId },
  });

  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("");
  const [page, setPage] = useState(1);
  const [modelsPerPage] = useState(8);
  const [displayModels, setDisplayModels] = useState([]);

  useEffect(() => {
    if (data?.findUniqueBrand?.models) {
      let filtered = data.findUniqueBrand.models;

      if (search) {
        filtered = filtered.filter((m) =>
          m.name.toLowerCase().includes(search.toLowerCase())
        );
      }

      if (filterType) {
        filtered = filtered.filter((m) => m.type === filterType);
      }

      setDisplayModels(filtered.slice(0, page * modelsPerPage));
    }
  }, [data, search, filterType, page, modelsPerPage]);

  if (loading) return <p>Loading models...</p>;
  if (error) return <p>Error loading models: {error.message}</p>;
  if (!data?.findUniqueBrand) return <p>No brand found.</p>;

  return (
    <div className="models-page" style={{ padding: "20px" }}>
      <h2>{data.findUniqueBrand.name} Models</h2>

      {/* Search & Filter */}
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search models..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
        >
          <option value="">All Types</option>
          {[...new Set(data.findUniqueBrand.models.map((m) => m.type))].map(
            (type) => (
              <option key={type} value={type}>
                {type}
              </option>
            )
          )}
        </select>
      </div>

      {/* Models Grid */}
      <div className="models-container">
        {displayModels.map((model) => (
          <div
            key={model.id}
            className="model-card"
            onClick={() =>
              navigate(`/details/${brandId}/${model.id.toString()}`)
            }
          >
            <img
              src={model.image}
              alt={model.name}
              style={{ width: "140px", height: "60px", objectFit: "contain" }}
            />
            <h2>{model.name}</h2>
            <p>{model.type}</p>
          </div>
        ))}
      </div>

      {/* Pagination */}
      {displayModels.length < data.findUniqueBrand.models.length && (
        <div style={{ textAlign: "center", marginTop: "20px" }}>
          <button className="button button-small" onClick={() => setPage(page + 1)}>
            Load More
          </button>
        </div>
      )}
    </div>
  );
}
