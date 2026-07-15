const isMobileDevice = typeof window !== 'undefined' && window.innerWidth < 768;

function createMotionProxy() {
    if (!isMobileDevice) return null;
    
    const handler = {
        get(target, prop) {
            // Return a component that renders a plain HTML element
            return React.forwardRef(function MotionShim(props, ref) {
                const cleanProps = {};
                for (const key in props) {
                    // Strip all framer-motion-specific props
                    if (['initial','animate','exit','whileInView','whileHover','whileTap',
                         'whileFocus','whileDrag','variants','transition','viewport',
                         'layout','layoutId','drag','dragConstraints','dragElastic',
                         'onAnimationStart','onAnimationComplete','onDragStart','onDragEnd',
                         'custom','inherit'].includes(key)) continue;
                    cleanProps[key] = props[key];
                }
                cleanProps.ref = ref;
                return React.createElement(prop, cleanProps);
            });
        }
    };
    return new Proxy({}, handler);
}

function createAnimatePresenceShim() {
    if (!isMobileDevice) return null;
    return function AnimatePresenceShim({ children }) {
        return children;
    };
}

export const mobileMotionProxy = createMotionProxy();
export const mobileAnimatePresenceShim = createAnimatePresenceShim();
export { isMobileDevice };
