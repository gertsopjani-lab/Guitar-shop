import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { useQuery, gql } from "@apollo/client";

const GET_MODEL_DETAILS = gql`
  query GetModelDetails($brandId: ID!, $modelId: ID!) {
    findUniqueModel(brandId: $brandId, modelId: $modelId) {
      id
      name
      type
      image
      description
      price
      specs {
        bodyWood
        neckWood
        fingerboardWood
        pickups
        tuners
        scaleLength
        bridge
      }
      musicians {
        name
        musicianImage
        bands
      }
    }
  }
`;

export default function GuitarDetails() {
  const { brandId, modelId } = useParams();
  const [tab, setTab] = useState("specs");
  const [musicianCount, setMusicianCount] = useState(2);

  const { loading, error, data } = useQuery(GET_MODEL_DETAILS, {
    variables: {
      brandId: brandId.toString(),
      modelId: modelId.toString(),
    },
  });

  if (loading) return <p>Loading guitar...</p>;
  if (error) return <p>Error loading guitar: {error.message}</p>;
  if (!data?.findUniqueModel) return <p>No guitar found.</p>;

  const guitar = data.findUniqueModel;

  return (
    <div className="guitar-details" style={{ padding: "20px" }}>
      <h1>{guitar.name}</h1>
      <img src={guitar.image} alt={guitar.name} />

      {/* Tabs */}
      <div className="tabs">
        <button
          className={`tab-button ${tab === "specs" ? "active" : ""}`}
          onClick={() => setTab("specs")}
        >
          Specs
        </button>
        <button
          className={`tab-button ${tab === "musicians" ? "active" : ""}`}
          onClick={() => setTab("musicians")}
        >
          Musicians
        </button>
      </div>

      <div className="tab-content">
        {tab === "specs" && (
          <div>
            <p>Type: {guitar.type}</p>
            <p>Price: ${guitar.price}</p>
            <p>Body Wood: {guitar.specs.bodyWood}</p>
            <p>Neck Wood: {guitar.specs.neckWood}</p>
            <p>Fingerboard Wood: {guitar.specs.fingerboardWood}</p>
            <p>Pickups: {guitar.specs.pickups}</p>
            <p>Tuners: {guitar.specs.tuners}</p>
            <p>Scale Length: {guitar.specs.scaleLength}</p>
            <p>Bridge: {guitar.specs.bridge}</p>
          </div>
        )}

        {tab === "musicians" && (
          <div>
            <div className="musicians-grid">
              {guitar.musicians
                ?.slice(0, musicianCount)
                .map((musician, idx) => (
                  <div key={idx} className="musician-card">
                    <img src={musician.musicianImage} alt={musician.name} />
                    <h4>{musician.name}</h4>
                    <p>{musician.bands?.join(", ")}</p>
                  </div>
                ))}
            </div>
            {musicianCount < guitar.musicians.length && (
              <div className="load-more-container">
                <button
                  className="button button-small"
                  onClick={() => setMusicianCount(musicianCount + 2)}
                >
                  Load More
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
