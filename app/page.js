// Main page component

"use client";

import Link from "next/link";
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
        background: "#EBF6F5",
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
              color="#168c57"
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
          </Box>
        </Box>
      </Box>

      {/* Center Content */}
      <Box textAlign="center" maxWidth={800} mx="auto" px={{ xs: 2, md: 0 }}>
        <Chip
          icon={<FiberManualRecordIcon />}
          label="Pakistan Board — Classes 9 to 12"
          sx={{
            mb: 3,
            bgcolor: "#D6F5E2",
            fontSize: { xs: 12, md: 14 },
            fontFamily: "sans-serif",
            padding: { xs: "6px 12px", md: "8px 16px" },
            color: "#576E46",
          }}
        />

        <Typography
          variant="h3"
          fontWeight="bold"
          mb={2}
          sx={{
            fontSize: { xs: 32, md: 48 },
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
          <Box component="span" sx={{ color: "#1e293b" }}>
            Prepare Smart, 
          </Box>
          <Box component="span" sx={{ color: "#576e46" }}>
            Score High
          </Box>
        </Typography>

        <Typography sx={{
          opacity: 0.9, mb: 6,
          color: "#4b5563",
          fontFamily: "sans-serif",
          margin: { xs: '0 16px 40px', md: '0 96px 40px' },
          fontSize: { xs: '17px', md: '20px' },
        }}>
          Get Notes, Guess Papers &amp; Past Papers for Classes 9–12
        </Typography>

        {/* Stats */}
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            gap: { xs: 5, md: 10 },
            justifyContent: "center",
            alignItems: "center",
            mb: { xs: 6, md: 0 },
          }}
        >
          <Box sx={{ textAlign: "center" }}>
            <Typography sx={{ fontSize: { xs: 26, md: 30 }, fontWeight: "bold", color: "#148A55" }}>
              500+
            </Typography>
            <Typography sx={{ fontSize: { xs: 14, md: 16 }, color: "#94a3b8" }}>Notes</Typography>
          </Box>

          <Box
            sx={{
              width: { xs: "70%", md: 1 },
              height: { xs: 1, md: "auto" },
              borderLeft: { xs: "none", md: "1px solid rgba(255,255,255,0.15)" },
              borderTop: { xs: "1px solid rgba(255,255,255,0.15)", md: "none" },
              mx: { xs: 0, md: 0 },
            }}
          />

          <Box sx={{ textAlign: "center" }}>
            <Typography sx={{ fontSize: { xs: 26, md: 30 }, fontWeight: "bold", color: "#148A55" }}>
              200+
            </Typography>
            <Typography sx={{ fontSize: { xs: 14, md: 16 }, color: "#94a3b8" }}>Past Papers</Typography>
          </Box>

          <Box
            sx={{
              width: { xs: "70%", md: 1 },
              height: { xs: 1, md: "auto" },
              borderLeft: { xs: "none", md: "1px solid rgba(255,255,255,0.15)" },
              borderTop: { xs: "1px solid rgba(255,255,255,0.15)", md: "none" },
              mx: { xs: 0, md: 0 },
            }}
          />

          <Box sx={{ textAlign: "center" }}>
            <Typography sx={{ fontSize: { xs: 26, md: 30 }, fontWeight: "bold", color: "#148A55" }}>
              50k+
            </Typography>
            <Typography sx={{ fontSize: { xs: 14, md: 16 }, color: "#94a3b8" }}>Students</Typography>
          </Box>
        </Box>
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

