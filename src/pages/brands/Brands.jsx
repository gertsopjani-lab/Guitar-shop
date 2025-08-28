import React from "react";
import { useQuery, gql } from "@apollo/client";
import { useNavigate } from "react-router-dom";

const GET_BRANDS = gql`
  query GetAllBrands {
    findAllBrands {
      id
      name
      image
    }
  }
`;

export default function Brands() {
  const navigate = useNavigate();
  const { loading, error, data } = useQuery(GET_BRANDS);

  if (loading) return <p>Loading brands...</p>;
  if (error) return <p>Error loading brands: {error.message}</p>;

  return (
    <div className="brands-page" style={{ padding: "20px" }}>
      <h1>Guitar Brands</h1>
      <div className="brands-container">
        {data.findAllBrands.map((brand) => (
          <div
            key={brand.id}
            className="brand-card"
            onClick={() => navigate(`/models/${brand.id}`)} // Navigate to page 2
          >
            <img
              src={brand.image}
              alt={brand.name}
              style={{ width: "140px", height: "60px", objectFit: "contain" }}
            />
            <h3>{brand.name}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}
