// Soccer Preloader Animation DHA Part II
// 10 Unique Preloader Animations

const Preloaders = {
    // Preloader 1: Rotating Soccer Ball
    preloader1: function(container) {
        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svg.setAttribute("width", "120");
        svg.setAttribute("height", "120");
        svg.setAttribute("viewBox", "0 0 100 100");
        svg.style.animation = "rotate 2s linear infinite";

        // Main ball
        const ball = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        ball.setAttribute("cx", "50");
        ball.setAttribute("cy", "50");
        ball.setAttribute("r", "40");
        ball.setAttribute("fill", "#1a1a1a");
        ball.setAttribute("stroke", "#fff");
        ball.setAttribute("stroke-width", "2");

        // Pentagon patterns
        const patterns = [
            { d: "M 50 10 L 30 30 L 50 50 L 70 30 Z" },
            { d: "M 50 50 L 30 30 L 10 50 L 30 70 Z" },
            { d: "M 50 50 L 70 30 L 90 50 L 70 70 Z" },
            { d: "M 50 50 L 30 70 L 50 90 L 70 70 Z" }
        ];

        svg.appendChild(ball);
        patterns.forEach(pattern => {
            const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
            path.setAttribute("d", pattern.d);
            path.setAttribute("fill", "#fff");
            svg.appendChild(path);
        });

        const center = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        center.setAttribute("cx", "50");
        center.setAttribute("cy", "50");
        center.setAttribute("r", "8");
        center.setAttribute("fill", "#fff");
        svg.appendChild(center);

        container.appendChild(svg);
    },

    // Preloader 2: Bouncing Ball
    preloader2: function(container) {
        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svg.setAttribute("width", "120");
        svg.setAttribute("height", "120");
        svg.setAttribute("viewBox", "0 0 100 100");

        const ball = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        ball.setAttribute("cx", "50");
        ball.setAttribute("cy", "50");
        ball.setAttribute("r", "15");
        ball.setAttribute("fill", "#1a1a1a");
        ball.setAttribute("stroke", "#fff");
        ball.setAttribute("stroke-width", "2");
        ball.style.animation = "bounce 1s ease-in-out infinite";

        const patterns = [
            { d: "M 50 35 L 40 45 L 50 50 L 60 45 Z" },
            { d: "M 50 50 L 40 45 L 35 50 L 40 55 Z" },
            { d: "M 50 50 L 60 45 L 65 50 L 60 55 Z" },
            { d: "M 50 50 L 40 55 L 50 65 L 60 55 Z" }
        ];

        svg.appendChild(ball);
        patterns.forEach(pattern => {
            const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
            path.setAttribute("d", pattern.d);
            path.setAttribute("fill", "#fff");
            path.style.animation = "bounce 1s ease-in-out infinite";
            svg.appendChild(path);
        });

        container.appendChild(svg);
    },

    // Preloader 3: Spinning Goal Post
    preloader3: function(container) {
        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svg.setAttribute("width", "120");
        svg.setAttribute("height", "120");
        svg.setAttribute("viewBox", "0 0 100 100");
        svg.style.animation = "spin 1.5s linear infinite";

        // Goal post structure
        const topBar = document.createElementNS("http://www.w3.org/2000/svg", "rect");
        topBar.setAttribute("x", "20");
        topBar.setAttribute("y", "40");
        topBar.setAttribute("width", "60");
        topBar.setAttribute("height", "8");
        topBar.setAttribute("fill", "#fff");

        const leftPost = document.createElementNS("http://www.w3.org/2000/svg", "rect");
        leftPost.setAttribute("x", "20");
        leftPost.setAttribute("y", "52");
        leftPost.setAttribute("width", "8");
        leftPost.setAttribute("height", "20");
        leftPost.setAttribute("fill", "#fff");

        const rightPost = document.createElementNS("http://www.w3.org/2000/svg", "rect");
        rightPost.setAttribute("x", "72");
        rightPost.setAttribute("y", "52");
        rightPost.setAttribute("width", "8");
        rightPost.setAttribute("height", "20");
        rightPost.setAttribute("fill", "#fff");

        const bottomBar = document.createElementNS("http://www.w3.org/2000/svg", "rect");
        bottomBar.setAttribute("x", "20");
        bottomBar.setAttribute("y", "68");
        bottomBar.setAttribute("width", "60");
        bottomBar.setAttribute("height", "8");
        bottomBar.setAttribute("fill", "#fff");

        // Ball above goal
        const ball = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        ball.setAttribute("cx", "50");
        ball.setAttribute("cy", "30");
        ball.setAttribute("r", "12");
        ball.setAttribute("fill", "#1a1a1a");
        ball.setAttribute("stroke", "#fff");
        ball.setAttribute("stroke-width", "2");

        const ballPattern = document.createElementNS("http://www.w3.org/2000/svg", "path");
        ballPattern.setAttribute("d", "M 50 18 L 42 30 L 50 35 L 58 30 Z");
        ballPattern.setAttribute("fill", "#fff");

        svg.appendChild(topBar);
        svg.appendChild(leftPost);
        svg.appendChild(rightPost);
        svg.appendChild(bottomBar);
        svg.appendChild(ball);
        svg.appendChild(ballPattern);

        container.appendChild(svg);
    },

    // Preloader 4: Pulsing Field
    preloader4: function(container) {
        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svg.setAttribute("width", "120");
        svg.setAttribute("height", "120");
        svg.setAttribute("viewBox", "0 0 100 100");

        const field = document.createElementNS("http://www.w3.org/2000/svg", "rect");
        field.setAttribute("x", "0");
        field.setAttribute("y", "40");
        field.setAttribute("width", "100");
        field.setAttribute("height", "20");
        field.setAttribute("fill", "#2d5016");
        field.style.animation = "pulse 1.5s ease-in-out infinite";

        const centerLine = document.createElementNS("http://www.w3.org/2000/svg", "line");
        centerLine.setAttribute("x1", "50");
        centerLine.setAttribute("y1", "40");
        centerLine.setAttribute("x2", "50");
        centerLine.setAttribute("y2", "60");
        centerLine.setAttribute("stroke", "#fff");
        centerLine.setAttribute("stroke-width", "2");

        const centerCircle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        centerCircle.setAttribute("cx", "50");
        centerCircle.setAttribute("cy", "50");
        centerCircle.setAttribute("r", "8");
        centerCircle.setAttribute("fill", "none");
        centerCircle.setAttribute("stroke", "#fff");
        centerCircle.setAttribute("stroke-width", "2");

        const centerDot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        centerDot.setAttribute("cx", "50");
        centerDot.setAttribute("cy", "50");
        centerDot.setAttribute("r", "3");
        centerDot.setAttribute("fill", "#fff");

        svg.appendChild(field);
        svg.appendChild(centerLine);
        svg.appendChild(centerCircle);
        svg.appendChild(centerDot);

        container.appendChild(svg);
    },

    // Preloader 5: Orbiting Balls
    preloader5: function(container) {
        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svg.setAttribute("width", "120");
        svg.setAttribute("height", "120");
        svg.setAttribute("viewBox", "0 0 100 100");

        const orbitPath = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        orbitPath.setAttribute("cx", "50");
        orbitPath.setAttribute("cy", "50");
        orbitPath.setAttribute("r", "30");
        orbitPath.setAttribute("fill", "none");
        orbitPath.setAttribute("stroke", "#333");
        orbitPath.setAttribute("stroke-width", "1");

        const ball1 = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        ball1.setAttribute("cx", "50");
        ball1.setAttribute("cy", "20");
        ball1.setAttribute("r", "8");
        ball1.setAttribute("fill", "#1a1a1a");
        ball1.setAttribute("stroke", "#fff");
        ball1.setAttribute("stroke-width", "1");
        ball1.style.animation = "orbit1 2s linear infinite";
        ball1.style.transformOrigin = "50px 50px";

        const ball2 = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        ball2.setAttribute("cx", "50");
        ball2.setAttribute("cy", "80");
        ball2.setAttribute("r", "8");
        ball2.setAttribute("fill", "#1a1a1a");
        ball2.setAttribute("stroke", "#fff");
        ball2.setAttribute("stroke-width", "1");
        ball2.style.animation = "orbit2 2s linear infinite";
        ball2.style.transformOrigin = "50px 50px";

        svg.appendChild(orbitPath);
        svg.appendChild(ball1);
        svg.appendChild(ball2);

        container.appendChild(svg);
    },

    // Preloader 6: Wave Motion
    preloader6: function(container) {
        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svg.setAttribute("width", "120");
        svg.setAttribute("height", "120");
        svg.setAttribute("viewBox", "0 0 100 100");
        svg.style.animation = "wave 1s ease-in-out infinite";

        const ball = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        ball.setAttribute("cx", "50");
        ball.setAttribute("cy", "50");
        ball.setAttribute("r", "20");
        ball.setAttribute("fill", "#1a1a1a");
        ball.setAttribute("stroke", "#fff");
        ball.setAttribute("stroke-width", "2");

        const pattern = document.createElementNS("http://www.w3.org/2000/svg", "path");
        pattern.setAttribute("d", "M 50 30 L 42 50 L 50 55 L 58 50 Z");
        pattern.setAttribute("fill", "#fff");

        svg.appendChild(ball);
        svg.appendChild(pattern);

        container.appendChild(svg);
    },

    // Preloader 7: Expanding Rings
    preloader7: function(container) {
        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svg.setAttribute("width", "120");
        svg.setAttribute("height", "120");
        svg.setAttribute("viewBox", "0 0 100 100");

        const centerBall = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        centerBall.setAttribute("cx", "50");
        centerBall.setAttribute("cy", "50");
        centerBall.setAttribute("r", "15");
        centerBall.setAttribute("fill", "#1a1a1a");
        centerBall.setAttribute("stroke", "#fff");
        centerBall.setAttribute("stroke-width", "2");

        const pattern = document.createElementNS("http://www.w3.org/2000/svg", "path");
        pattern.setAttribute("d", "M 50 35 L 42 50 L 50 55 L 58 50 Z");
        pattern.setAttribute("fill", "#fff");

        const ring1 = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        ring1.setAttribute("cx", "50");
        ring1.setAttribute("cy", "50");
        ring1.setAttribute("r", "25");
        ring1.setAttribute("fill", "none");
        ring1.setAttribute("stroke", "#fff");
        ring1.setAttribute("stroke-width", "1");
        ring1.setAttribute("opacity", "0.5");
        ring1.style.animation = "expand1 2s ease-in-out infinite";

        const ring2 = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        ring2.setAttribute("cx", "50");
        ring2.setAttribute("cy", "50");
        ring2.setAttribute("r", "35");
        ring2.setAttribute("fill", "none");
        ring2.setAttribute("stroke", "#fff");
        ring2.setAttribute("stroke-width", "1");
        ring2.setAttribute("opacity", "0.3");
        ring2.style.animation = "expand2 2s ease-in-out infinite";
        ring2.style.animationDelay = "0.3s";

        svg.appendChild(ring2);
        svg.appendChild(ring1);
        svg.appendChild(centerBall);
        svg.appendChild(pattern);

        container.appendChild(svg);
    },

    // Preloader 8: Rotating Field Lines
    preloader8: function(container) {
        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svg.setAttribute("width", "120");
        svg.setAttribute("height", "120");
        svg.setAttribute("viewBox", "0 0 100 100");
        svg.style.animation = "rotateField 2s linear infinite";

        const field = document.createElementNS("http://www.w3.org/2000/svg", "rect");
        field.setAttribute("x", "0");
        field.setAttribute("y", "45");
        field.setAttribute("width", "100");
        field.setAttribute("height", "10");
        field.setAttribute("fill", "#2d5016");

        const centerLine = document.createElementNS("http://www.w3.org/2000/svg", "line");
        centerLine.setAttribute("x1", "50");
        centerLine.setAttribute("y1", "0");
        centerLine.setAttribute("x2", "50");
        centerLine.setAttribute("y2", "100");
        centerLine.setAttribute("stroke", "#fff");
        centerLine.setAttribute("stroke-width", "2");

        const centerCircle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        centerCircle.setAttribute("cx", "50");
        centerCircle.setAttribute("cy", "50");
        centerCircle.setAttribute("r", "12");
        centerCircle.setAttribute("fill", "none");
        centerCircle.setAttribute("stroke", "#fff");
        centerCircle.setAttribute("stroke-width", "2");

        svg.appendChild(field);
        svg.appendChild(centerLine);
        svg.appendChild(centerCircle);

        container.appendChild(svg);
    },

    // Preloader 9: Morphing Ball
    preloader9: function(container) {
        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svg.setAttribute("width", "120");
        svg.setAttribute("height", "120");
        svg.setAttribute("viewBox", "0 0 100 100");

        const ball = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        ball.setAttribute("cx", "50");
        ball.setAttribute("cy", "50");
        ball.setAttribute("r", "18");
        ball.setAttribute("fill", "#1a1a1a");
        ball.setAttribute("stroke", "#fff");
        ball.setAttribute("stroke-width", "2");
        ball.style.animation = "morph 2s ease-in-out infinite";

        const patterns = [
            { d: "M 50 32 L 40 50 L 50 55 L 60 50 Z" },
            { d: "M 50 55 L 40 50 L 35 55 L 40 60 Z" },
            { d: "M 50 55 L 60 50 L 65 55 L 60 60 Z" },
            { d: "M 50 55 L 40 60 L 50 68 L 60 60 Z" }
        ];

        svg.appendChild(ball);
        patterns.forEach(pattern => {
            const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
            path.setAttribute("d", pattern.d);
            path.setAttribute("fill", "#fff");
            svg.appendChild(path);
        });

        container.appendChild(svg);
    },

    // Preloader 10: Multi-Ball Spinner
    preloader10: function(container) {
        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svg.setAttribute("width", "120");
        svg.setAttribute("height", "120");
        svg.setAttribute("viewBox", "0 0 100 100");

        const orbitPath = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        orbitPath.setAttribute("cx", "50");
        orbitPath.setAttribute("cy", "50");
        orbitPath.setAttribute("r", "25");
        orbitPath.setAttribute("fill", "none");
        orbitPath.setAttribute("stroke", "#333");
        orbitPath.setAttribute("stroke-width", "1");

        const positions = [
            { cx: 50, cy: 25, delay: 0 },
            { cx: 75, cy: 50, delay: 0.375 },
            { cx: 50, cy: 75, delay: 0.75 },
            { cx: 25, cy: 50, delay: 1.125 }
        ];

        positions.forEach((pos, index) => {
            const ball = document.createElementNS("http://www.w3.org/2000/svg", "circle");
            ball.setAttribute("cx", pos.cx);
            ball.setAttribute("cy", pos.cy);
            ball.setAttribute("r", "6");
            ball.setAttribute("fill", "#1a1a1a");
            ball.setAttribute("stroke", "#fff");
            ball.setAttribute("stroke-width", "1");
            ball.style.animation = `spinOrbit${index + 1} 1.5s linear infinite`;
            ball.style.transformOrigin = "50px 50px";
            ball.style.animationDelay = `${pos.delay}s`;
            svg.appendChild(ball);
        });

        svg.appendChild(orbitPath);

        container.appendChild(svg);
    }
};

