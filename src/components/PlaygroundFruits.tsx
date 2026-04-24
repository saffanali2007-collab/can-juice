import React from 'react';
import { motion } from 'motion/react';
import { CartoonBlueberry, CartoonGreenApple, CartoonMango, CartoonPeach } from './CartoonFruits';

const PlaygroundFruits: React.FC = () => {
  const fruitConfig = [
    { Component: CartoonBlueberry, size: 80, top: '15%', left: '10%', delay: 0 },
    { Component: CartoonGreenApple, size: 100, top: '45%', left: '85%', delay: 1.5 },
    { Component: CartoonPeach, size: 90, top: '75%', left: '15%', delay: 3 },
    { Component: CartoonMango, size: 85, top: '25%', left: '75%', delay: 4.5 },
    { Component: CartoonGreenApple, size: 70, top: '85%', left: '70%', delay: 2 },
    { Component: CartoonBlueberry, size: 60, top: '65%', left: '55%', delay: 5.5 },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {fruitConfig.map((fruit, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{ 
            top: fruit.top, 
            left: fruit.left,
            width: fruit.size,
            height: fruit.size
          }}
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, -5, 0],
          }}
          transition={{
            duration: 4 + Math.random() * 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: fruit.delay
          }}
        >
          <fruit.Component />
        </motion.div>
      ))}
    </div>
  );
};

export default PlaygroundFruits;
