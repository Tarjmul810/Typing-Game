import { motion } from 'framer-motion';

const ResultBox = ({ stats }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="bg-blue-50 p-4 rounded-md text-center space-y-1"
    >
      <p className="text-lg text-blue-500 font-medium">You typed: {stats.wordsPerMinute} WPM</p>
      <p className="text-lg text-blue-500 font-medium">Accuracy: {stats.accuracy}%</p>
    </motion.div>
  );
};

export default ResultBox;
