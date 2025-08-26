import { useState, useEffect } from "react";

export default function User({ name, mail, image, id }) {
  const [likes, setLikes] = useState(0);
  const [showDetails, setShowDetails] = useState(true);

  useEffect(() => {
    if (likes === 10) alert("Du har nået 10 likes!");
  }, [likes]);

  return (
    <div className="user-card">
      <img src={image} />
      <h2>{name}</h2>
      {showDetails && (
        <div>
          <p>Mail: {mail}</p>
          <p>ID: {id}</p>
        </div>
      )}
      <button onClick={() => setLikes(likes + 1)}>Like</button>
      <p>Likes: {likes}</p>
      <button onClick={() => setLikes(0)}>Reset Likes</button>
      <button onClick={() => setShowDetails(!showDetails)}>
        {showDetails ? "Skjul" : "Vis"} detaljer
      </button>
    </div>
  );
}
