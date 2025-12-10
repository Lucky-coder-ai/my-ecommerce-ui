import Slider from "react-slick";
import Box from "@mui/material/Box";

const carouselImages = [
  "/images/fashion.jpg",
  "/images/electronics.jpg",
  "/images/beauty.jpg",
  "/images/furniture.jpg",
  "/images/toys.jpg",
];

export default function HomeCarousel({images}) {
  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    speed: 500,
    autoplaySpeed: 2500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
  };

  return (
    <Box sx={{ width: "100%", maxHeight: "900px", overflow: "hidden" }}>
      <Slider {...settings}>
        {images.map((img, index) => (
          <Box key={index}>
            <img
              src={img}
              alt="carousel"
              style={{
                width: "100%",
                height: "900px",
                objectFit: "cover",
                borderRadius: "10px",
              }}
            />
          </Box>
        ))}
      </Slider>
    </Box>
  );
}
