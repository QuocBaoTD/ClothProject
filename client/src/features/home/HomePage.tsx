import { Box, Button, Typography } from "@mui/material";
import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <Box maxWidth="xl" mx="auto" px={4} position="relative">
      <Box
        display="flex"
        flexDirection="column"
        alignItems="center"
        justifyContent="center"
        position="relative"
      >
        <img
          src="/images/hero1.jpg"
          alt="ski resort image"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            zIndex: 0
          }}          
        />
        <Box display='flex' flexDirection='column' p={8} alignItems='center' position='relative' borderRadius={4}>
          <Typography variant="h1" color="White" fontWeight='bold' textAlign='center' sx={{my: 3}}>
            Welcome to the Ski Resore App
          </Typography>
           <Button variant="contained" size="large" component={Link} to="/catalog" sx={{mt: 8, backgroundImage: "linear-gradient(to right, #2564eb, #06b6d4)", fontWeight: "bold", color: "white", borderRadius: "16px", px: 8, py: 2, border: '2px solid transparent'}}>
            Go to Shop
           </Button>
        </Box>
      </Box>
    </Box>
  );
}
