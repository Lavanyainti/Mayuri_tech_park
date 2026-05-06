import { motion, useTransform } from "framer-motion";

const GallerySlide = ({
  img,
  index,
  total,
  scrollYProgress,
  BASE_URL
}) => {

  /* EACH SLIDE RANGE */
  const start = index / total;
  const end = (index + 1) / total;

  const opacity = useTransform(
    scrollYProgress,
    [start - 0.15, start, end, end + 0.15],
    [0, 1, 1, 0]
  );

  return (
    <motion.div
      style={{ opacity }}
      className="absolute inset-0"
    >
      <img
        src={BASE_URL + img.replace(/\\/g, "/")}
        className="w-full h-full object-cover"
        alt=""
      />

      <div className="absolute inset-0 bg-black/40" />

      <div className="absolute bottom-20 left-16 text-white">
        <h2 className="text-5xl font-bold">
          Project Gallery
        </h2>

        <p className="mt-4 text-lg text-gray-200">
          Premium spaces crafted for modern lifestyle.
        </p>
      </div>
    </motion.div>
  );
};

export default GallerySlide;