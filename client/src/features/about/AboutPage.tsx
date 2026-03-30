import {
  Alert,
  AlertTitle,
  Button,
  ButtonGroup,
  Container,
  List,
  ListItem,
  Typography,
} from "@mui/material";
import {
  useLazyGet500ErrorQuery,
  useLazyGet400ErrorQuery,
  useLazyGet401ErrorQuery,
  useLazyGet404ErrorQuery,
  useLazyGetValidationErrorQuery,
} from "./errorApi";
import { useState } from "react";

export default function AboutPage() {
  const [validationErrors, setValidationErros] = useState<string[]>([]);

  const [trigger404Error] = useLazyGet404ErrorQuery();
  const [trigger400Error] = useLazyGet400ErrorQuery();
  const [trigger401Error] = useLazyGet401ErrorQuery();
  const [trigger500Error] = useLazyGet500ErrorQuery();
  const [triggerValidateError] = useLazyGetValidationErrorQuery();

  const helperValidation = async () => {
    try {
      await triggerValidateError().unwrap();
    } catch (error: unknown) {
      if (
        error &&
        typeof error === "object" &&
        "message" in error &&
        typeof (error as { message: unknown }).message == "string"
      ) {
        const arrayError = (error as { message: string }).message.split(", ");
        setValidationErros(arrayError);
      }
    }
  };

  return (
    <Container maxWidth="lg">
      <Typography gutterBottom variant="h3">
        Errors for testing
      </Typography>
      <ButtonGroup sx={{ gap: "15px" }}>
        <Button
          variant="contained"
          onClick={() => trigger404Error().catch((err) => console.log(err))}
        >
          Test 404 Error
        </Button>
        <Button
          variant="contained"
          onClick={() => trigger400Error().catch((err) => console.error(err))}
        >
          Test 400 Error
        </Button>{" "}
        <Button
          variant="contained"
          onClick={() => trigger401Error().catch((err) => console.error(err))}
        >
          Test 401 Error
        </Button>{" "}
        <Button
          variant="contained"
          onClick={() => trigger500Error().catch((err) => console.log(err))}
        >
          Test 500 Error
        </Button>{" "}
        <Button variant="contained" onClick={helperValidation}>
          Test validate Error
        </Button>
      </ButtonGroup>
      {validationErrors.length > 0 && (
        <Alert severity="error">
          <AlertTitle>Validation Errror</AlertTitle>
          <List>{validationErrors.map((error) => (
            <ListItem key={error}>{error}</ListItem>
          ))}</List>
        </Alert>
      )}
    </Container>
  );
}
