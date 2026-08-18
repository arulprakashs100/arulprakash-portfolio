/**
 * Single Majestic Organic Tree Logic
 * Generates a beautiful, single organic tree structure using Bezier curves,
 * and attaches round fruits with hover tooltips at terminal nodes.
 */

document.addEventListener('DOMContentLoaded', () => {
  const treeContainer = document.getElementById('tech-tree-container');
  if (!treeContainer) return;

  const svgGroup = document.getElementById('fractal-tree-group');
  const fruitsContainer = document.getElementById('fruits-container');

  // Extended Project Data Dictionary - 16 Unique Projects based on User's Repos
  const projectData = [
    {
      id: 'resolvia', title: 'ResolviaAI Application', category: 'category-ai', img: 'assets/thumb-ai.jpg',
      github: 'https://github.com/arulprakashs100/ResolviaAI-Application-'
    },
    {
      id: 'leave', title: 'Employee Leave Management', category: 'category-java', img: 'git image/employee leave mangement.png',
      github: 'https://github.com/arulprakashs100/employee-leave-management-system'
    },
    {
      id: 'divine', title: 'Divine Tamilnadu Portal', category: 'category-frontend', img: 'git image/temple.png',
      github: 'https://github.com/arulprakashs100/divine-tamilnadu-cultural-heritage-portal'
    },
    {
      id: 'music', title: 'CodeAlpha Music Player', category: 'category-frontend', img: 'git image/music.png',
      github: 'https://github.com/arulprakashs100/CodeAlpha_MusicPlayer1'
    },
    {
      id: 'student', title: 'Student Management', category: 'category-java', img: 'git image/student mangement.png',
      github: 'https://github.com/arulprakashs100/Student-Management'
    },
    {
      id: 'anime', title: 'Anime Encyclopedia', category: 'category-frontend', img: 'git image/anime.png',
      github: 'https://github.com/arulprakashs100/anime-encyclopedia'
    },
    {
      id: 'gallery', title: 'CodeAlpha Image Gallery', category: 'category-frontend', img: 'git image/image gallery.png',
      github: 'https://github.com/arulprakashs100/CodeAlpha_ImageGallery'
    },
    {
      id: 'wonders', title: 'Wonders of the Universe', category: 'category-frontend', img: 'assets/thumb-heritage.jpg',
      github: 'https://github.com/arulprakashs100/wonders-of-the-universe'
    },
    {
      id: 'smiletech', title: 'SmileTech Training System', category: 'category-java', img: 'git image/smile tech.png',
      github: 'https://github.com/arulprakashs100/smiletech-training-management-system'
    },
    {
      id: 'riceshop', title: 'Rice Shop Order System', category: 'category-spring', img: 'git image/rice.png',
      github: 'https://github.com/arulprakashs100/rice-shop-order-management-system'
    },
    {
      id: 'health', title: 'Health Checker App', category: 'category-ai', img: 'git image/smart health checker.png',
      github: 'https://github.com/arulprakashs100/health-checker-app'
    },
    {
      id: 'paper', title: 'Paper Presentation', category: 'category-portfolio', img: 'assets/thumb-frontend.jpg',
      github: 'https://github.com/arulprakashs100/paper-presentation'
    },
    {
      id: 'calc', title: 'CodeAlpha Calculator', category: 'category-frontend', img: 'git image/calculator.png',
      github: 'https://github.com/arulprakashs100/CodeAlpha_Calculator'
    },
    {
      id: 'result', title: 'School Result System', category: 'category-java', img: 'git image/school student management.png',
      github: 'https://github.com/arulprakashs100/school-student-result-management-system'
    },
    {
      id: 'proj2', title: 'Project 2', category: 'category-robotics', img: 'assets/thumb-robotics.jpg',
      github: 'https://github.com/arulprakashs100/Project2'
    },
    {
      id: 'proj3', title: 'Project 3', category: 'category-iot', img: 'assets/thumb-robotics.jpg',
      github: 'https://github.com/arulprakashs100/project3'
    }
  ];

  // 1. Generate Environment Particles
  const firefliesContainer = document.querySelector('.fireflies-container');
  if (firefliesContainer) {
    for (let i = 0; i < 40; i++) {
      const firefly = document.createElement('div');
      firefly.className = 'firefly';
      firefly.style.left = `${Math.random() * 100}%`;
      firefly.style.top = `${Math.random() * 100}%`;
      firefly.style.animationDelay = `${Math.random() * 15}s`;
      firefly.style.animationDuration = `${10 + Math.random() * 10}s`;
      firefliesContainer.appendChild(firefly);
    }
  }

  const leavesContainer = document.querySelector('.holographic-leaves-container');
  if (leavesContainer) {
    for (let i = 0; i < 40; i++) {
      const leaf = document.createElement('div');
      leaf.className = 'holo-leaf';
      // Spawn leaves mostly from the tree canopy area (center top)
      leaf.style.left = `${20 + Math.random() * 60}%`;
      leaf.style.top = `${5 + Math.random() * 40}%`;
      leaf.style.animationDelay = `${Math.random() * 15}s`;
      leaf.style.animationDuration = `${8 + Math.random() * 10}s`;
      leaf.style.animationIterationCount = 'infinite';
      // Randomize size slightly
      const size = 8 + Math.random() * 8;
      leaf.style.width = `${size}px`;
      leaf.style.height = `${size}px`;
      leavesContainer.appendChild(leaf);
    }
  }

  // 2. Procedural Organic Tree Generator
  let pathCounter = 0;
  const terminalNodes = []; 
  const candidateNodes = [];

  function toRad(deg) { return deg * Math.PI / 180; }

  /**
   * Recursive function to draw the organic tree
   */
  function drawOrganicBranch(startX, startY, angleDeg, length, depth, maxDepth, parentPathsStr) {
    if (depth === 0) return;

    const angle = toRad(angleDeg);
    const endX = startX + Math.cos(angle) * length;
    const endY = startY + Math.sin(angle) * length;

    // Control points for Bezier curve to make it organic and twisty
    const cp1X = startX + Math.cos(angle - 0.2) * (length * 0.5) + (Math.random() - 0.5) * 30;
    const cp1Y = startY + Math.sin(angle - 0.2) * (length * 0.5) + (Math.random() - 0.5) * 30;
    const cp2X = endX - Math.cos(angle + 0.2) * (length * 0.5) + (Math.random() - 0.5) * 30;
    const cp2Y = endY - Math.sin(angle + 0.2) * (length * 0.5) + (Math.random() - 0.5) * 30;

    const pathData = `M ${startX.toFixed(1)},${startY.toFixed(1)} C ${cp1X.toFixed(1)},${cp1Y.toFixed(1)} ${cp2X.toFixed(1)},${cp2Y.toFixed(1)} ${endX.toFixed(1)},${endY.toFixed(1)}`;
    
    const currentPathId = `branch-${pathCounter++}`;
    const newParentPathsStr = parentPathsStr ? `${parentPathsStr},${currentPathId}` : currentPathId;

    // Stroke width based on depth (thick at bottom, thin at top)
    const thickness = Math.max(1.5, Math.pow(depth, 1.3));
    
    // Create SVG Path
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute('d', pathData);
    path.setAttribute('id', currentPathId);
    path.setAttribute('class', 'neural-branch');
    path.setAttribute('stroke-width', thickness);
    path.setAttribute('data-path', parentPathsStr); 
    path.style.transitionDelay = `${(maxDepth - depth) * 0.5}s`;

    // Make the main trunk visually heavier
    if (depth >= maxDepth - 1) {
      path.style.opacity = '0.5';
      const corePath = path.cloneNode();
      corePath.setAttribute('id', currentPathId + '-core');
      corePath.setAttribute('stroke-width', thickness * 0.6);
      corePath.style.opacity = '1';
      corePath.style.stroke = '#22D3EE';
      svgGroup.appendChild(corePath);
    }

    svgGroup.appendChild(path);

    // Save ONLY the very outermost branch tips (depth === 1) as candidate locations for fruits
    // This ensures fruits are strictly on the OUTSIDE of the tree canopy, never inside
    if (depth === 1) {
      candidateNodes.push({ x: endX, y: endY, pathId: currentPathId, parentPaths: newParentPathsStr });
    }

    if (depth > 1) {
      // Force 3 branches near the base for maximum spread, then organically 2 or 3
      const numBranches = (depth >= maxDepth - 2) ? 3 : (Math.random() > 0.4 ? 2 : 3);
      
      for (let i = 0; i < numBranches; i++) {
        let angleOffsetDeg = (Math.random() * 40) - 20; 
        
        // Ensure wide spread to fill both left and right sides completely
        if (numBranches === 3) {
           if (i === 0) angleOffsetDeg = -35 - Math.random() * 15; // force wide left
           if (i === 1) angleOffsetDeg = 35 + Math.random() * 15;  // force wide right
           if (i === 2) angleOffsetDeg = (Math.random() * 20) - 10; // center
        } else {
           if (i === 0) angleOffsetDeg = -25 - Math.random() * 15; // force left
           if (i === 1) angleOffsetDeg = 25 + Math.random() * 15;  // force right
        }
        
        const newAngleDeg = angleDeg + angleOffsetDeg;
        const newLength = length * (0.75 + Math.random() * 0.15); // Shrink length naturally
        
        drawOrganicBranch(endX, endY, newAngleDeg, newLength, depth - 1, maxDepth, newParentPathsStr);
      }
    }
  }

  // Draw The Single Massive Tree Trunk
  // Reduced initial length to 140 to make the tree smaller
  drawOrganicBranch(500, 950, -90, 140, 7, 7, "");

  // 3. Attach Projects using Farthest Point Sampling for perfect 2D distribution
  const selectedTerminals = [];
  // Keep all terminal tips, allowing fruits to hang down to the bottom corners
  const validNodes = candidateNodes;

  if (validNodes.length > 0 && projectData.length > 0) {
    // 1. Pick the first fruit near the top center of the canopy
    let firstNode = validNodes[0];
    let minDistCenter = Infinity;
    validNodes.forEach(n => {
      const dist = Math.pow(n.x - 500, 2) + Math.pow(n.y - 200, 2);
      if (dist < minDistCenter) {
        minDistCenter = dist;
        firstNode = n;
      }
    });
    selectedTerminals.push(firstNode);

    // 2. Iteratively pick the remaining fruits to maximize distance from already selected fruits
    for (let i = 1; i < projectData.length; i++) {
      let farthestNode = null;
      let maxOfMinDistances = -1;

      validNodes.forEach(node => {
        if (selectedTerminals.includes(node)) return;
        
        let minDistanceToSelected = Infinity;
        selectedTerminals.forEach(sel => {
          const dist = Math.pow(node.x - sel.x, 2) + Math.pow(node.y - sel.y, 2);
          if (dist < minDistanceToSelected) {
            minDistanceToSelected = dist;
          }
        });

        if (minDistanceToSelected > maxOfMinDistances) {
          maxOfMinDistances = minDistanceToSelected;
          farthestNode = node;
        }
      });

      if (farthestNode) {
        selectedTerminals.push(farthestNode);
      }
    }
  }

  // Generate Fruit DOM elements with Tooltips
  const fruitNodesList = [];
  projectData.forEach((project, index) => {
    const terminal = selectedTerminals[index];
    if (!terminal) return;
    
    // Position as percentage
    const leftPercent = (terminal.x / 1000) * 100;
    const topPercent = (terminal.y / 1000) * 100;

    const fruit = document.createElement('div');
    fruit.className = `fruit ${project.category}`;
    // The node core will inherit the category colors defined in CSS
    fruit.style.left = `${leftPercent}%`;
    fruit.style.top = `${topPercent}%`;
    fruit.style.transitionDelay = `${3.5 + Math.random()}s`;
    
    // Add path data for hover traversal
    fruit.setAttribute('data-id', project.id);
    fruit.setAttribute('data-path', terminal.parentPaths);

    // Construct the round fruit internals + Hover Tooltip
    fruit.innerHTML = `
      <div class="node-pulse"></div>
      <div class="node-core" style="border-color: currentColor"></div>
      
      <div class="fruit-tooltip">
        <img src="${project.img}" alt="${project.title}">
        <h4>${project.title}</h4>
        <a href="${project.github}" target="_blank" class="tooltip-github-btn">View on GitHub</a>
      </div>
    `;

    fruitsContainer.appendChild(fruit);
    fruitNodesList.push(fruit);
  });


  // 4. Intersection Observer for Tree Entrance Animation
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        treeContainer.classList.add('visible');
        
        setTimeout(() => {
          treeContainer.classList.add('active');
          fruitNodesList.forEach(node => {
            node.style.animationDelay = `-${Math.random() * 4}s`;
          });
        }, 5000);
        
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  observer.observe(treeContainer);

  // 5. Interactive Nodes, Hover Path Highlighting
  let activePaths = [];

  function highlightPath(fruitNode) {
    activePaths.forEach(path => path.classList.remove('active-flow'));
    activePaths = [];

    const parentPathsStr = fruitNode.getAttribute('data-path');
    if (!parentPathsStr) return;

    const parentIds = parentPathsStr.split(',');
    parentIds.forEach(id => {
      const p = document.getElementById(id.trim());
      if (p) {
        activePaths.push(p);
        p.classList.add('active-flow');
      }
    });
  }

  function clearHighlight() {
    activePaths.forEach(path => path.classList.remove('active-flow'));
    activePaths = [];
  }

  fruitNodesList.forEach(node => {
    // HOVER highlights the path. The tooltip visibility is handled entirely by CSS (.fruit:hover .fruit-tooltip)
    node.addEventListener('mouseenter', () => {
      highlightPath(node);
    });

    node.addEventListener('mouseleave', () => {
      clearHighlight();
    });
  });

});
