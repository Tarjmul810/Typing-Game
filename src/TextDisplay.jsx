import { motion } from "framer-motion";

const TextDisplay = ({ textToType, userInput }) => {
    return (
        <motion.div className='flex flex-wrap gap-[1px] font-mono text-lg leading-relaxed whitespace-pre-wrap'
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}>
            {textToType.split('').map((char, index) => {
                let typedChar = userInput[index];
                let className = '';
                let animateProps = {};

                if (typedChar === undefined) className = 'text-gray-500';
                else if (typedChar === char) {
                    className = 'text-green-500';
                    animateProps = {
                        initial: { scale: 0.8, opacity: 0 },
                        animate: { scale: 1, opacity: 1 },
                        transition: { duration: 0.3, ease: "easeOut" }
                    }
                } else {
                    className = 'text-red-500';
                    animateProps = {
                        animate : {
                            x : [0, -4, 4, -4, 4, 0]
                        },
                        transition : {
                            duration: 0.4,
                            ease: "easeInOut",}
                    }}
            
                const SpanTag = (typedChar === char || typedChar !== undefined) ? motion.span : 'span';

                return <SpanTag key={index} className={className} {...animateProps} >{char}</SpanTag>;
            })}
        </motion.div>
    );
};

export default TextDisplay;
