// Main page component

"use client";

import Link from "next/link";
import Image from "next/image";
import { 
  Box, 
  Button, 
  Card, 
  CardContent, 
  Chip, 
  Stack, 
  Typography 
} from "@mui/material";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";

const HomePage = () => {
  return (
    <Box
      sx={{
        background: "linear-gradient(-45deg, #0284c7, #0f766e, #0284c7, #0f766e)",
        backgroundSize: "400% 400%",
        animation: "gradientShift 5s ease infinite",
        "@keyframes gradientShift": {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" },
        },
        color: "white",
        pt: { xs: 2, md: 3 },
        pb: { xs: 20, md: 30 },
        px: 0,
        position: "relative",
        width: "100vw",
        left: "49.5%",
        right: "49.5%",
        marginLeft: "-50vw",
        marginRight: "-50vw",
        marginTop: "-0.5vw",
      }}
    >
      {/* Top Bar */}
      <Box
        sx={{
          maxWidth: 1200,
          mx: "auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: { xs: 4, md: 6 },
          px: { xs: 2, md: 5 },
          flexDirection: { xs: 'column', md: 'row' },
          gap: { xs: 2, md: 0 },
        }}
      >
        <Box display="flex" alignItems="center" gap={1.5} flexDirection={{ xs: 'column', md: 'row' }}>
          <Box sx={{
            width: { xs: 150, md: 200 },
            height: { xs: 70, md: 90 },
            position: 'relative',
            animation: 'fadeInUp 1s ease-out',
            '@keyframes fadeInUp': {
              '0%': {
                opacity: 0,
                transform: 'translateY(30px)',
              },
              '100%': {
                opacity: 1,
                transform: 'translateY(0)',
              },
            },
          }}>
            {/* <Image 
              src="/next.svg" 
              alt="SB Notes Logo" 
              fill 
              style={{ objectFit: 'contain' }} 
            /> */}
          </Box>
          <Box textAlign={{ xs: 'center', md: 'left' }}>
            <Typography
              fontSize={{ xs: 20, md: 24 }}
              fontWeight="bold"
              sx={{
                animation: 'fadeInUp 1s ease-out 0.2s both',
                '@keyframes fadeInUp': {
                  '0%': {
                    opacity: 0,
                    transform: 'translateY(30px)',
                  },
                  '100%': {
                    opacity: 1,
                    transform: 'translateY(0)',
                  },
                },
              }}
            >
              ExamPrep Hub
            </Typography>
            <Typography
              fontSize={{ xs: 12, md: 15 }}
              variant="caption"
              sx={{
                opacity: 0.8,
                animation: 'fadeInUp 1s ease-out 0.4s both',
                '@keyframes fadeInUp': {
                  '0%': {
                    opacity: 0,
                    transform: 'translateY(30px)',
                  },
                  '100%': {
                    opacity: 1,
                    transform: 'translateY(0)',
                  },
                },
              }}
            >
              Study Materials Platform
            </Typography>
          </Box>
        </Box>

        <Box display="flex" alignItems="center" gap={1} flexDirection={{ xs: 'column', md: 'row' }}>
          <Link href="/login" passHref>
            <Button
              sx={{
                color: "#FFFFFFE6",
                fontSize: { xs: "12px", md: "14px" },
                fontFamily: "sans-serif",
                padding: { xs: "8px 12px", md: "10px 16px" },
                bgcolor: { xs: "rgba(255,255,255,0.2)", md: "transparent" },
                border: { xs: "1px solid rgba(255,255,255,0.5)", md: "none" },
                hover: {
                  backgroundColor: "rgba(255,255,255,0.1)",
                },
              }}
            >
              Login
            </Button>
          </Link>
          <Chip
            icon={<LocationOnIcon />}
            label="Pakistan"
            sx={{
              bgcolor: "rgba(255,255,255,0.15)",
              color: "white",
              cursor: "pointer",
              fontSize: { xs: 12, md: 14 },
              fontFamily: "sans-serif",
              backgroundColor: "#FFFFFF33",
              padding: { xs: "16px 12px", md: "20px 16px" },
              hover: { backgroundColor: "#FFFFFF55" },
            }}
          />
        </Box>
      </Box>

      {/* Center Content */}
      <Box textAlign="center" maxWidth={800} mx="auto" px={{ xs: 2, md: 0 }}>
        <Chip
          icon={<FiberManualRecordIcon />}
          label="Class 9-12 Materials"
          sx={{
            mb: 3,
            bgcolor: "rgba(255,255,255,0.15)",
            fontSize: { xs: 12, md: 14 },
            fontFamily: "sans-serif",
            padding: { xs: "6px 12px", md: "8px 16px" },
            color: "#FFFFFFE6",
          }}
        />

        <Typography
          variant="h3"
          fontWeight="bold"
          mb={2}
          sx={{
            fontSize: { xs: 32, md: 48 },
            color: "#FFFFFF",
            fontFamily: "sans-serif",
            animation: 'fadeInUp 1s ease-out',
            '@keyframes fadeInUp': {
              '0%': {
                opacity: 0,
                transform: 'translateY(30px)',
              },
              '100%': {
                opacity: 1,
                transform: 'translateY(0)',
              },
            },
          }}
        >
          Find Study Notes
        </Typography>

        <Typography sx={{
          opacity: 0.9, mb: 6,
          color: "#CCFBF1",
          fontFamily: "sans-serif",
          margin: { xs: '0 16px 40px', md: '0 96px 40px' },
          fontSize: { xs: '14px', md: '16px' },
        }}>
          Access notes for classes 9 to 12
        </Typography>
      </Box>
      
      {/* <Stack marginTop={16} direction="column" spacing={2} alignItems="center">
        <Link href="/class9" style={{ textDecoration: "none" }}>
          <Card
            sx={{ width: 200, cursor: "pointer", "&:hover": { boxShadow: 6 } }}
          >
            <CardContent>
              <Image
                src="/next.svg"
                alt="Class 9"
                width={100}
                height={100}
              />
              <Typography variant="h6">Class 9</Typography>
            </CardContent>
          </Card>
        </Link>
        <Link href="/class10" style={{ textDecoration: "none" }}>
          <Card
            sx={{ width: 200, cursor: "pointer", "&:hover": { boxShadow: 6 } }}
          >
            <CardContent>
              <Image
                src="/next.svg"
                alt="Class 10"
                width={100}
                height={100}
              />
              <Typography variant="h6">Class 10</Typography>
            </CardContent>
          </Card>
        </Link>
      </Stack> */}
    </Box>
  );
};

export default HomePage;

