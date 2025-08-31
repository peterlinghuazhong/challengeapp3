import { useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Typography,
  Grid,
} from "@mui/material";

// Test data - Do not modify
const pokemon = [
  { id: 1, name: "Pikachu", type: "Electric", power: 82 },
  { id: 2, name: "Charizard", type: "Fire", power: 94 },
  { id: 3, name: "Squirtle", type: "Water", power: 78 },
  { id: 4, name: "Mewtwo", type: "Psychic", power: 99 },
  { id: 5, name: "Bulbasaur", type: "Grass", power: 80 },
];

// Type color
const typeColors = {
  Electric: "#FFD54F",
  Fire: "#EF5350",
  Water: "#42A5F5",
  Psychic: "#AB47BC",
  Grass: "#66BB6A",
};

function App() {
  const [selectedType, setSelectedType] = useState("All");

  const types = ["All", ...new Set(pokemon.map((p) => p.type))];

  const filteredPokemon = pokemon.filter((p) =>
    selectedType === "All" ? true : p.type === selectedType
  );
  console.log(filteredPokemon);
  return (
    <div>
      {/* Title  of  Pokemon  */}
      <Typography sx={{ fontSize: 50 }}>Pokemon Type Browser</Typography>

      {/* Buttons */}
      <Box sx={{ display: "flex", gap: 2, mb: 3, flexWrap: "wrap" }}>
        {types.map((type) => (
          <Button
            key={type}
            variant={selectedType === type ? "contained" : "outlined"}
            onClick={() => setSelectedType(type)}
          >
            {type} (
            {type === "All"
              ? pokemon.length
              : pokemon.filter((p) => p.type === type).length}
            )
          </Button>
        ))}
      </Box>

      {/* Pokemon Grid */}
      <Grid container spacing={2}>
        {filteredPokemon.map((p) => (
          <Grid item xs={12} sm={6} md={4} key={p.id}>
            <Card
              sx={{
                backgroundColor: typeColors[p.type] || "#e0e0e0",
                color: "white",
              }}
            >
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  {p.name}
                </Typography>
                <Typography>Type: {p.type}</Typography>
                <Typography>Power: {p.power}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </div>
  );
}

export default App;
