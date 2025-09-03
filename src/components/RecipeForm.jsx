import { useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import Input from "@mui/material/Input";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import { Chip, TextareaAutosize, TextField, Box, Grid } from "@mui/material";
import SaveIcon from "@mui/icons-material/Save";
import RestaurantIcon from "@mui/icons-material/Restaurant";
import { useNavigate } from "react-router-dom";

const RecipeForm = ({ selectedRecipe, onChange }) => {
  // TODO: Improvement: replace ingredients, setIngredients with updatedRecipe.ingredients
  const [ingredient, setIngredient] = useState("");
  const [updatedRecipe, setUpdatedRecipe] = useState();
  const navigate = useNavigate();

  useEffect(() => {
    // it means we are editing recipe
    if (selectedRecipe) {
      setUpdatedRecipe(selectedRecipe);
    }

    // it means we are creating not editing recipe
    if (!selectedRecipe) {
      const uid = uuidv4();

      const initialRecipe = {
        id: uid,
        name: "",
        instruction: "",
        ingredients: [],
      };

      setUpdatedRecipe(initialRecipe);
    }
  }, [selectedRecipe]);

  const handleAddIngredient = () => {
    setUpdatedRecipe((prev) => ({
      ...prev,
      ingredients: [...prev.ingredients, ingredient],
    }));
    setIngredient("");
  };

  const handleRemoveIngredient = (ingredient) => {
    setUpdatedRecipe((prev) => ({
      ...prev,
      ingredients: prev.ingredients.filter((i) => i !== ingredient),
    }));
  };

  const handleUpdateIngredient = (e) => setIngredient(e.target.value);

  const handleSubmit = (e) => {
    e.preventDefault();
    onChange(updatedRecipe);
  };

  return (
    <form onSubmit={handleSubmit}>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          width: "50vw",
          marginLeft: "auto",
          marginRight: "auto",
        }}
      >
        <Button type="button" onClick={() => navigate("/")}>
          Back
        </Button>
        <TextField
          label="Name"
          variant="outlined"
          sx={{ mb: 2, mt: 1 }}
          InputLabelProps={{ shrink: true }}
          value={updatedRecipe?.name}
          onChange={(e) =>
            setUpdatedRecipe({ ...updatedRecipe, name: e.target.value })
          }
        />

        <TextField
          multiline
          placeholder="This box is for instruction"
          sx={{ mb: 2, mt: 1 }}
          // style={{ width: 200 }}
          value={updatedRecipe?.instruction}
          onChange={(e) =>
            setUpdatedRecipe({
              ...updatedRecipe,
              instruction: e.target.value,
            })
          }
        />
        <Box
          sx={{
            display: "flex",
            gap: "0.2em",
            flexWrap: "wrap",
            mb: 2,
          }}
        >
          {updatedRecipe?.ingredients?.map((ing) => (
            <Chip
              //add avatar
              key={ing}
              label={ing}
              // sx={{
              //   bgcolor: "#cbddb7ff",
              // }}
              color="secondary"
              onClick={() => handleRemoveIngredient(ing)}
            />
          ))}
        </Box>
        <div>
          <TextField
            value={ingredient}
            onChange={handleUpdateIngredient}
            label="Ingredient"
            variant="outlined"
            fullWidth
          />

          {/* <Input value={ingredient} onChange={handleUpdateIngredient} /> */}
          <Box display="flex" gap={2} mt={5} justifyContent={"flex-end"}>
            <Button
              variant="contained"
              color="success"
              type="button"
              sx={{
                //animation
                transition: "all 0.3s ease-in-out",
                "&:hover": {
                  borderColor: "primary.main",
                  boxShadow: 5,
                  transform: "scale(1.02)",
                },
              }}
              startIcon={<RestaurantIcon />}
              onClick={handleAddIngredient}
            >
              Add Ingredient
            </Button>

            <Button
              type="submit"
              variant="contained"
              sx={{
                //animation
                transition: "all 0.3s ease-in-out",
                "&:hover": {
                  borderColor: "primary.main",
                  boxShadow: 5,
                  transform: "scale(1.02)",
                },
              }}
              startIcon={<SaveIcon />}
            >
              Save
            </Button>
          </Box>
          {/* moved ingredients list to top of field */}
          {/* <div>
            {updatedRecipe?.ingredients?.map((ing) => (
              <Chip
                key={ing}
                label={ing}
                onClick={() => handleRemoveIngredient(ing)}
              />
            ))}
          </div> */}
        </div>
      </Box>
    </form>
  );
};

export default RecipeForm;
