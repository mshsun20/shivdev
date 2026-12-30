import React from 'react';
import { motion } from 'framer-motion';
import {
    container,
    fadeLeft,
    fadeRight,
    fadeTop,
    zoomFadeIn
} from "../animations/allVariants";

const pageVariants = {
    initial: {
        opacity: 0,
        y: 18,
    },
    animate: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.35,
            ease: 'easeOut',
        },
    },
    exit: {
        opacity: 0,
        y: -12,
        transition: {
            duration: 0.2,
            ease: 'easeIn',
        },
    },
};

const PageAnimation = ({ children, className = '' }) => {
    return (
        <motion.div
            variants={fadeRight}
            initial="initial"
            animate="animate"
            exit="exit"
            className={className}
        >
            {children}
        </motion.div>
    );
};

export default React.memo(PageAnimation);