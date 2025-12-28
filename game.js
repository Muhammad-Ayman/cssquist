/**
 * CSS Quest - Master CSS Through Play
 * 
 * A comprehensive CSS learning game teaching:
 * - Flexbox
 * - CSS Grid
 * - Positioning
 * - Transforms
 * - And more!
 * 
 * Architecture Overview:
 * ----------------------
 * 1. LEVEL SYSTEM: Each level is an object with HTML, target CSS, validation rules
 * 2. CSS INJECTION: User CSS is injected via a <style> element into the player frame
 * 3. VALIDATION: Uses getComputedStyle() to compare player result with target
 * 4. PROGRESS: Saved to localStorage for persistence
 * 
 * Adding New Levels:
 * ------------------
 * Add a new object to the LEVELS array with:
 * - category: Category name (e.g., 'flexbox', 'grid')
 * - title: Level title
 * - description: Instructions for the player
 * - html: HTML structure for the game elements
 * - targetCSS: The correct CSS solution
 * - allowedProperties: Array of CSS properties the player can use
 * - hints: Array of hint strings (1-2 per level)
 * - validate: Function that receives (playerFrame, targetFrame) and returns boolean
 * - containerSelector: CSS selector for the element user styles apply to
 */

// ============================================
// CSS PROPERTY USAGE GUIDE
// ============================================

/**
 * Usage examples for CSS properties shown on hover
 * Maps property names to example syntax
 */
const CSS_PROPERTY_USAGE = {
    // Flexbox
    'display': 'display: flex;\ndisplay: grid;\ndisplay: block;',
    'justify-content': 'justify-content: center;\njustify-content: flex-start;\njustify-content: flex-end;\njustify-content: space-between;\njustify-content: space-around;',
    'align-items': 'align-items: center;\nalign-items: flex-start;\nalign-items: flex-end;\nalign-items: stretch;',
    'align-content': 'align-content: center;\nalign-content: flex-start;\nalign-content: space-between;',
    'flex-direction': 'flex-direction: row;\nflex-direction: column;\nflex-direction: row-reverse;\nflex-direction: column-reverse;',
    'flex-wrap': 'flex-wrap: wrap;\nflex-wrap: nowrap;\nflex-wrap: wrap-reverse;',
    'flex-grow': 'flex-grow: 1;\nflex-grow: 2;',
    'flex-shrink': 'flex-shrink: 0;\nflex-shrink: 1;',
    'flex-basis': 'flex-basis: auto;\nflex-basis: 100px;\nflex-basis: 50%;',
    'gap': 'gap: 10px;\ngap: 1rem;\ngap: 10px 20px;',
    
    // CSS Grid
    'grid-template-columns': 'grid-template-columns: 1fr 1fr 1fr;\ngrid-template-columns: 100px auto 1fr;\ngrid-template-columns: repeat(3, 1fr);\ngrid-template-columns: repeat(auto-fit, minmax(100px, 1fr));',
    'grid-template-rows': 'grid-template-rows: 80px 80px;\ngrid-template-rows: auto 1fr;\ngrid-template-rows: repeat(2, 100px);',
    'grid-column': 'grid-column: 1;\ngrid-column: span 2;\ngrid-column: 1 / 3;\ngrid-column: 1 / -1;',
    'grid-column-start': 'grid-column-start: 1;\ngrid-column-start: span 2;',
    'grid-column-end': 'grid-column-end: 3;\ngrid-column-end: -1;',
    'grid-row': 'grid-row: 1;\ngrid-row: span 2;\ngrid-row: 1 / 3;',
    'grid-row-start': 'grid-row-start: 1;\ngrid-row-start: span 2;',
    'grid-row-end': 'grid-row-end: 3;\ngrid-row-end: -1;',
    'grid-area': 'grid-area: header;\ngrid-area: 1 / 1 / 3 / 3;',
    
    // Positioning
    'position': 'position: relative;\nposition: absolute;\nposition: fixed;\nposition: sticky;',
    'top': 'top: 0;\ntop: 10px;\ntop: 50%;',
    'right': 'right: 0;\nright: 10px;\nright: 20%;',
    'bottom': 'bottom: 0;\nbottom: 10px;\nbottom: 50%;',
    'left': 'left: 0;\nleft: 10px;\nleft: 20%;',
    'z-index': 'z-index: 1;\nz-index: 10;\nz-index: -1;',
    
    // Transforms
    'transform': 'transform: rotate(45deg);\ntransform: scale(1.5);\ntransform: translateX(20px);\ntransform: rotate(45deg) scale(1.2);',
    'transform-origin': 'transform-origin: center;\ntransform-origin: top left;\ntransform-origin: 50% 50%;',
    
    // Sizing
    'width': 'width: 100px;\nwidth: 50%;\nwidth: auto;',
    'height': 'height: 100px;\nheight: 50%;\nheight: auto;',
    'min-width': 'min-width: 100px;\nmin-width: 50%;',
    'max-width': 'max-width: 500px;\nmax-width: 100%;',
    'min-height': 'min-height: 100px;',
    'max-height': 'max-height: 500px;',
    
    // Spacing
    'margin': 'margin: 10px;\nmargin: 10px 20px;\nmargin: auto;',
    'padding': 'padding: 10px;\npadding: 10px 20px;',
};

// ============================================
// LEVEL DEFINITIONS
// ============================================

const LEVELS = [
    // ========================================
    // FLEXBOX LEVELS
    // ========================================
    {
        id: 'flex-1',
        category: 'flexbox',
        title: 'Center the Frog',
        description: 'Use Flexbox to center the frog both horizontally and vertically in the pond.',
        html: `
            <div class="game-pond pond">
                <div class="game-frog">
                    <span class="pupil-left"></span>
                    <span class="pupil-right"></span>
                </div>
            </div>
        `,
        targetCSS: `
            display: flex;
            justify-content: center;
            align-items: center;
        `,
        allowedProperties: ['display', 'justify-content', 'align-items'],
        hints: [
            'Start with display: flex to enable Flexbox on the container.',
            'Use justify-content for horizontal and align-items for vertical alignment.'
        ],
        containerSelector: '.pond',
        // Validation checks that:
        // 1. The pond container uses display: flex
        // 2. The frog position matches the target
        requiredStyles: { 'display': 'flex' },
        validate: function(playerFrame, targetFrame) {
            const playerPond = playerFrame.querySelector('.pond');
            const targetPond = targetFrame.querySelector('.pond');
            
            // First check: container must be a flex container
            const playerStyle = getComputedStyle(playerPond);
            if (playerStyle.display !== 'flex') return false;
            
            // Second check: positions must match
            return compareElementPositions(
                playerFrame.querySelector('.game-frog'),
                targetFrame.querySelector('.game-frog')
            );
        }
    },
    {
        id: 'flex-2',
        category: 'flexbox',
        title: 'Frogs in a Row',
        description: 'Align all the frogs to the right side of the pond using Flexbox.',
        html: `
            <div class="game-pond pond">
                <div class="game-frog small">
                    <span class="pupil-left"></span>
                    <span class="pupil-right"></span>
                </div>
                <div class="game-frog small red">
                    <span class="pupil-left"></span>
                    <span class="pupil-right"></span>
                </div>
                <div class="game-frog small blue">
                    <span class="pupil-left"></span>
                    <span class="pupil-right"></span>
                </div>
            </div>
        `,
        targetCSS: `
            display: flex;
            justify-content: flex-end;
        `,
        allowedProperties: ['display', 'justify-content', 'align-items'],
        hints: [
            'Use display: flex first to make the pond a flex container.',
            'justify-content: flex-end moves items to the end of the main axis.'
        ],
        containerSelector: '.pond',
        validate: function(playerFrame, targetFrame) {
            const playerPond = playerFrame.querySelector('.pond');
            const playerStyle = getComputedStyle(playerPond);
            
            // Must be flex container
            if (playerStyle.display !== 'flex') return false;
            
            const playerFrogs = playerFrame.querySelectorAll('.game-frog');
            const targetFrogs = targetFrame.querySelectorAll('.game-frog');
            return compareMultipleElements(playerFrogs, targetFrogs);
        }
    },
    {
        id: 'flex-3',
        category: 'flexbox',
        title: 'Space Between',
        description: 'Spread the frogs evenly across the pond with space between them.',
        html: `
            <div class="game-pond pond">
                <div class="game-frog small">
                    <span class="pupil-left"></span>
                    <span class="pupil-right"></span>
                </div>
                <div class="game-frog small yellow">
                    <span class="pupil-left"></span>
                    <span class="pupil-right"></span>
                </div>
                <div class="game-frog small purple">
                    <span class="pupil-left"></span>
                    <span class="pupil-right"></span>
                </div>
            </div>
        `,
        targetCSS: `
            display: flex;
            justify-content: space-between;
            align-items: center;
        `,
        allowedProperties: ['display', 'justify-content', 'align-items'],
        hints: [
            'space-between distributes items with equal space between them.',
            'Don\'t forget to center them vertically with align-items!'
        ],
        containerSelector: '.pond',
        validate: function(playerFrame, targetFrame) {
            const playerPond = playerFrame.querySelector('.pond');
            const playerStyle = getComputedStyle(playerPond);
            
            // Must be flex container
            if (playerStyle.display !== 'flex') return false;
            
            const playerFrogs = playerFrame.querySelectorAll('.game-frog');
            const targetFrogs = targetFrame.querySelectorAll('.game-frog');
            return compareMultipleElements(playerFrogs, targetFrogs);
        }
    },
    {
        id: 'flex-4',
        category: 'flexbox',
        title: 'Column of Frogs',
        description: 'Stack the frogs in a vertical column and center them horizontally.',
        html: `
            <div class="game-pond pond">
                <div class="game-frog small">
                    <span class="pupil-left"></span>
                    <span class="pupil-right"></span>
                </div>
                <div class="game-frog small red">
                    <span class="pupil-left"></span>
                    <span class="pupil-right"></span>
                </div>
                <div class="game-frog small blue">
                    <span class="pupil-left"></span>
                    <span class="pupil-right"></span>
                </div>
            </div>
        `,
        targetCSS: `
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
        `,
        allowedProperties: ['display', 'flex-direction', 'justify-content', 'align-items'],
        hints: [
            'flex-direction: column changes the main axis to vertical.',
            'With column direction, align-items centers horizontally!'
        ],
        containerSelector: '.pond',
        validate: function(playerFrame, targetFrame) {
            const playerPond = playerFrame.querySelector('.pond');
            const playerStyle = getComputedStyle(playerPond);
            
            // Must be flex container with column direction
            if (playerStyle.display !== 'flex') return false;
            if (playerStyle.flexDirection !== 'column') return false;
            
            const playerFrogs = playerFrame.querySelectorAll('.game-frog');
            const targetFrogs = targetFrame.querySelectorAll('.game-frog');
            return compareMultipleElements(playerFrogs, targetFrogs);
        }
    },
    {
        id: 'flex-5',
        category: 'flexbox',
        title: 'Reverse Order',
        description: 'Reverse the order of the frogs so the purple one is first.',
        html: `
            <div class="game-pond pond">
                <div class="game-frog small">
                    <span class="pupil-left"></span>
                    <span class="pupil-right"></span>
                </div>
                <div class="game-frog small yellow">
                    <span class="pupil-left"></span>
                    <span class="pupil-right"></span>
                </div>
                <div class="game-frog small purple">
                    <span class="pupil-left"></span>
                    <span class="pupil-right"></span>
                </div>
            </div>
        `,
        targetCSS: `
            display: flex;
            flex-direction: row-reverse;
            align-items: center;
        `,
        allowedProperties: ['display', 'flex-direction', 'justify-content', 'align-items'],
        hints: [
            'flex-direction can also reverse the order of items!',
            'Try row-reverse to flip the horizontal order.'
        ],
        containerSelector: '.pond',
        validate: function(playerFrame, targetFrame) {
            const playerPond = playerFrame.querySelector('.pond');
            const playerStyle = getComputedStyle(playerPond);
            
            // Must be flex container with row-reverse
            if (playerStyle.display !== 'flex') return false;
            if (playerStyle.flexDirection !== 'row-reverse') return false;
            
            const playerFrogs = playerFrame.querySelectorAll('.game-frog');
            const targetFrogs = targetFrame.querySelectorAll('.game-frog');
            return compareMultipleElements(playerFrogs, targetFrogs);
        }
    },
    {
        id: 'flex-6',
        category: 'flexbox',
        title: 'Wrap Around',
        description: 'Make the frogs wrap to the next line when they run out of space. Center them.',
        html: `
            <div class="game-pond pond">
                <div class="game-frog small"></div>
                <div class="game-frog small red"></div>
                <div class="game-frog small blue"></div>
                <div class="game-frog small yellow"></div>
                <div class="game-frog small purple"></div>
                <div class="game-frog small"></div>
                <div class="game-frog small red"></div>
            </div>
        `,
        targetCSS: `
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            align-content: center;
        `,
        allowedProperties: ['display', 'flex-wrap', 'justify-content', 'align-items', 'align-content'],
        hints: [
            'flex-wrap: wrap allows items to flow to the next line.',
            'align-content controls spacing between wrapped lines.'
        ],
        containerSelector: '.pond',
        validate: function(playerFrame, targetFrame) {
            const playerPond = playerFrame.querySelector('.pond');
            const playerStyle = getComputedStyle(playerPond);
            
            // Must be flex container with wrap
            if (playerStyle.display !== 'flex') return false;
            if (playerStyle.flexWrap !== 'wrap') return false;
            
            const playerFrogs = playerFrame.querySelectorAll('.game-frog');
            const targetFrogs = targetFrame.querySelectorAll('.game-frog');
            return compareMultipleElements(playerFrogs, targetFrogs, 15); // More tolerance for wrap
        }
    },

    // ========================================
    // CSS GRID LEVELS
    // ========================================
    {
        id: 'grid-1',
        category: 'grid',
        title: 'Create a Grid',
        description: 'Create a 3-column grid for the garden plots. Each column should be equal width.',
        html: `
            <div class="game-garden garden">
                <div class="garden-cell"><span class="plant plant-carrot"></span></div>
                <div class="garden-cell"><span class="plant plant-tomato"></span></div>
                <div class="garden-cell"><span class="plant plant-corn"></span></div>
                <div class="garden-cell"><span class="plant plant-lettuce"></span></div>
                <div class="garden-cell"><span class="plant plant-pepper"></span></div>
                <div class="garden-cell"><span class="plant plant-carrot"></span></div>
            </div>
        `,
        targetCSS: `
            display: grid;
            grid-template-columns: 1fr 1fr 1fr;
            gap: 10px;
        `,
        allowedProperties: ['display', 'grid-template-columns', 'gap'],
        hints: [
            'Use display: grid to create a grid container.',
            '1fr means one fraction of the available space. Use three 1fr values for equal columns.'
        ],
        containerSelector: '.garden',
        validate: function(playerFrame, targetFrame) {
            const playerGarden = playerFrame.querySelector('.garden');
            const playerStyle = getComputedStyle(playerGarden);
            
            // Must be grid container
            if (playerStyle.display !== 'grid') return false;
            
            const playerCells = playerFrame.querySelectorAll('.garden-cell');
            const targetCells = targetFrame.querySelectorAll('.garden-cell');
            return compareMultipleElements(playerCells, targetCells, 10);
        }
    },
    {
        id: 'grid-2',
        category: 'grid',
        title: 'Define Rows',
        description: 'Create a 2x3 grid (2 rows, 3 columns). Each row should be 80px tall.',
        html: `
            <div class="game-garden garden">
                <div class="garden-cell"><span class="plant plant-carrot"></span></div>
                <div class="garden-cell"><span class="plant plant-tomato"></span></div>
                <div class="garden-cell"><span class="plant plant-corn"></span></div>
                <div class="garden-cell"><span class="plant plant-lettuce"></span></div>
                <div class="garden-cell"><span class="plant plant-pepper"></span></div>
                <div class="garden-cell"><span class="plant plant-carrot"></span></div>
            </div>
        `,
        targetCSS: `
            display: grid;
            grid-template-columns: 1fr 1fr 1fr;
            grid-template-rows: 80px 80px;
            gap: 10px;
        `,
        allowedProperties: ['display', 'grid-template-columns', 'grid-template-rows', 'gap'],
        hints: [
            'grid-template-rows defines the height of each row.',
            'You can use pixel values like 80px for fixed row heights.'
        ],
        containerSelector: '.garden',
        validate: function(playerFrame, targetFrame) {
            const playerGarden = playerFrame.querySelector('.garden');
            const playerStyle = getComputedStyle(playerGarden);
            
            // Must be grid container
            if (playerStyle.display !== 'grid') return false;
            
            const playerCells = playerFrame.querySelectorAll('.garden-cell');
            const targetCells = targetFrame.querySelectorAll('.garden-cell');
            return compareMultipleElements(playerCells, targetCells, 10);
        }
    },
    {
        id: 'grid-3',
        category: 'grid',
        title: 'Column Span',
        description: 'Make the first carrot plot span across 2 columns.',
        html: `
            <div class="game-garden garden">
                <div class="garden-cell carrot-plot"><span class="plant plant-carrot"></span></div>
                <div class="garden-cell"><span class="plant plant-tomato"></span></div>
                <div class="garden-cell"><span class="plant plant-corn"></span></div>
                <div class="garden-cell"><span class="plant plant-lettuce"></span></div>
                <div class="garden-cell"><span class="plant plant-pepper"></span></div>
            </div>
        `,
        targetCSS: `
            grid-column: span 2;
        `,
        allowedProperties: ['grid-column', 'grid-column-start', 'grid-column-end'],
        hints: [
            'grid-column can make an element span multiple columns.',
            'Use "span 2" to span across 2 columns.'
        ],
        containerSelector: '.carrot-plot',
        containerWrapperCSS: `
            display: grid;
            grid-template-columns: 1fr 1fr 1fr;
            gap: 10px;
        `,
        validate: function(playerFrame, targetFrame) {
            const playerCell = playerFrame.querySelector('.carrot-plot');
            const targetCell = targetFrame.querySelector('.carrot-plot');
            return compareElementDimensions(playerCell, targetCell);
        }
    },
    {
        id: 'grid-4',
        category: 'grid',
        title: 'Place Items',
        description: 'Move the carrot to row 2, column 3 using grid placement.',
        html: `
            <div class="game-garden garden">
                <div class="garden-cell empty"></div>
                <div class="garden-cell empty"></div>
                <div class="garden-cell empty"></div>
                <div class="garden-cell empty"></div>
                <div class="garden-cell empty"></div>
                <div class="garden-cell carrot-plot"><span class="plant plant-carrot"></span></div>
            </div>
        `,
        targetCSS: `
            grid-column: 3;
            grid-row: 2;
        `,
        allowedProperties: ['grid-column', 'grid-row', 'grid-area'],
        hints: [
            'grid-column and grid-row specify exact placement.',
            'Column 3 means the third column, Row 2 means the second row.'
        ],
        containerSelector: '.carrot-plot',
        containerWrapperCSS: `
            display: grid;
            grid-template-columns: 1fr 1fr 1fr;
            grid-template-rows: 80px 80px;
            gap: 10px;
        `,
        validate: function(playerFrame, targetFrame) {
            const playerCell = playerFrame.querySelector('.carrot-plot');
            const targetCell = targetFrame.querySelector('.carrot-plot');
            return compareElementPositions(playerCell, targetCell, 10);
        }
    },
    {
        id: 'grid-5',
        category: 'grid',
        title: 'Grid Area',
        description: 'Make the tomato plot span 2 columns and 2 rows (a 2x2 area).',
        html: `
            <div class="game-garden garden">
                <div class="garden-cell tomato-plot"><span class="plant plant-tomato"></span></div>
                <div class="garden-cell"><span class="plant plant-corn"></span></div>
                <div class="garden-cell"><span class="plant plant-lettuce"></span></div>
                <div class="garden-cell"><span class="plant plant-pepper"></span></div>
            </div>
        `,
        targetCSS: `
            grid-column: span 2;
            grid-row: span 2;
        `,
        allowedProperties: ['grid-column', 'grid-row', 'grid-area'],
        hints: [
            'You can span both columns AND rows at the same time.',
            'Combine grid-column: span 2 with grid-row: span 2.'
        ],
        containerSelector: '.tomato-plot',
        containerWrapperCSS: `
            display: grid;
            grid-template-columns: 1fr 1fr 1fr;
            grid-template-rows: 80px 80px;
            gap: 10px;
        `,
        validate: function(playerFrame, targetFrame) {
            const playerCell = playerFrame.querySelector('.tomato-plot');
            const targetCell = targetFrame.querySelector('.tomato-plot');
            return compareElementDimensions(playerCell, targetCell, 10);
        }
    },
    {
        id: 'grid-6',
        category: 'grid',
        title: 'Auto-fit Grid',
        description: 'Create a responsive grid that automatically fits as many 100px columns as possible.',
        html: `
            <div class="game-garden garden">
                <div class="garden-cell"><span class="plant plant-carrot"></span></div>
                <div class="garden-cell"><span class="plant plant-tomato"></span></div>
                <div class="garden-cell"><span class="plant plant-corn"></span></div>
                <div class="garden-cell"><span class="plant plant-lettuce"></span></div>
                <div class="garden-cell"><span class="plant plant-pepper"></span></div>
                <div class="garden-cell"><span class="plant plant-carrot"></span></div>
            </div>
        `,
        targetCSS: `
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
            gap: 10px;
        `,
        allowedProperties: ['display', 'grid-template-columns', 'gap'],
        hints: [
            'repeat(auto-fit, ...) creates as many columns as can fit.',
            'minmax(100px, 1fr) means at least 100px but can grow to fill space.'
        ],
        containerSelector: '.garden',
        validate: function(playerFrame, targetFrame) {
            const playerGarden = playerFrame.querySelector('.garden');
            const playerStyle = getComputedStyle(playerGarden);
            
            // Must be grid container
            if (playerStyle.display !== 'grid') return false;
            
            const playerCells = playerFrame.querySelectorAll('.garden-cell');
            const targetCells = targetFrame.querySelectorAll('.garden-cell');
            return compareMultipleElements(playerCells, targetCells, 10);
        }
    },

    // ========================================
    // POSITIONING LEVELS
    // ========================================
    {
        id: 'pos-1',
        category: 'positioning',
        title: 'Relative Move',
        description: 'Move the frog 50px down and 30px right from its normal position.',
        html: `
            <div class="game-pond pond" style="display: flex; align-items: flex-start;">
                <div class="game-frog movable">
                    <span class="pupil-left"></span>
                    <span class="pupil-right"></span>
                </div>
            </div>
        `,
        targetCSS: `
            position: relative;
            top: 50px;
            left: 30px;
        `,
        allowedProperties: ['position', 'top', 'right', 'bottom', 'left'],
        hints: [
            'position: relative lets you move an element from its normal position.',
            'Use top and left to push it down and right.'
        ],
        containerSelector: '.movable',
        validate: function(playerFrame, targetFrame) {
            const playerFrog = playerFrame.querySelector('.movable');
            const targetFrog = targetFrame.querySelector('.movable');
            return compareElementPositions(playerFrog, targetFrog, 5);
        }
    },
    {
        id: 'pos-2',
        category: 'positioning',
        title: 'Absolute Corner',
        description: 'Position the frog in the bottom-right corner of the pond.',
        html: `
            <div class="game-pond pond" style="position: relative;">
                <div class="game-frog movable">
                    <span class="pupil-left"></span>
                    <span class="pupil-right"></span>
                </div>
            </div>
        `,
        targetCSS: `
            position: absolute;
            bottom: 10px;
            right: 10px;
        `,
        allowedProperties: ['position', 'top', 'right', 'bottom', 'left'],
        hints: [
            'position: absolute positions relative to the nearest positioned ancestor.',
            'Use bottom and right to anchor to the corner.'
        ],
        containerSelector: '.movable',
        validate: function(playerFrame, targetFrame) {
            const playerFrog = playerFrame.querySelector('.movable');
            const targetFrog = targetFrame.querySelector('.movable');
            return compareElementPositions(playerFrog, targetFrog, 5);
        }
    },

    // ========================================
    // TRANSFORM LEVELS
    // ========================================
    {
        id: 'transform-1',
        category: 'transforms',
        title: 'Rotate the Frog',
        description: 'Rotate the frog 45 degrees clockwise.',
        html: `
            <div class="game-pond pond" style="display: flex; justify-content: center; align-items: center;">
                <div class="game-frog movable">
                    <span class="pupil-left"></span>
                    <span class="pupil-right"></span>
                </div>
            </div>
        `,
        targetCSS: `
            transform: rotate(45deg);
        `,
        allowedProperties: ['transform'],
        hints: [
            'The transform property can rotate elements.',
            'Use rotate(45deg) for a 45-degree rotation.'
        ],
        containerSelector: '.movable',
        validate: function(playerFrame, targetFrame) {
            const playerFrog = playerFrame.querySelector('.movable');
            const targetFrog = targetFrame.querySelector('.movable');
            const playerStyle = getComputedStyle(playerFrog);
            const targetStyle = getComputedStyle(targetFrog);
            return playerStyle.transform === targetStyle.transform;
        }
    },
    {
        id: 'transform-2',
        category: 'transforms',
        title: 'Scale Up',
        description: 'Make the frog twice as big using transforms.',
        html: `
            <div class="game-pond pond" style="display: flex; justify-content: center; align-items: center;">
                <div class="game-frog movable small">
                    <span class="pupil-left"></span>
                    <span class="pupil-right"></span>
                </div>
            </div>
        `,
        targetCSS: `
            transform: scale(2);
        `,
        allowedProperties: ['transform'],
        hints: [
            'scale() changes the size of an element.',
            'scale(2) makes it twice as big.'
        ],
        containerSelector: '.movable',
        validate: function(playerFrame, targetFrame) {
            const playerFrog = playerFrame.querySelector('.movable');
            const targetFrog = targetFrame.querySelector('.movable');
            const playerStyle = getComputedStyle(playerFrog);
            const targetStyle = getComputedStyle(targetFrog);
            return playerStyle.transform === targetStyle.transform;
        }
    }
];

// ============================================
// GAME STATE
// ============================================

/**
 * Game state object
 * - currentLevelIndex: Current level being played
 * - completedLevels: Set of completed level IDs
 * - hintsUsed: Map of level ID to number of hints used
 * - currentCategory: Currently selected category filter
 */
const gameState = {
    currentLevelIndex: 0,
    completedLevels: new Set(),
    hintsUsed: new Map(),
    currentCategory: 'all',
    currentHintIndex: 0
};

// ============================================
// DOM ELEMENTS
// ============================================

const elements = {
    // Header
    categoryLabel: document.getElementById('categoryLabel'),
    levelCounter: document.getElementById('levelCounter'),
    progressFill: document.getElementById('progressFill'),
    levelSelectBtn: document.getElementById('levelSelectBtn'),
    resetBtn: document.getElementById('resetBtn'),
    
    // Left Panel
    levelBadge: document.getElementById('levelBadge'),
    levelTitle: document.getElementById('levelTitle'),
    levelDescription: document.getElementById('levelDescription'),
    allowedProperties: document.getElementById('allowedProperties'),
    codeEditor: document.getElementById('codeEditor'),
    hintBtn: document.getElementById('hintBtn'),
    hintCount: document.getElementById('hintCount'),
    hintDisplay: document.getElementById('hintDisplay'),
    hintText: document.getElementById('hintText'),
    hintClose: document.getElementById('hintClose'),
    prevLevelBtn: document.getElementById('prevLevelBtn'),
    nextLevelBtn: document.getElementById('nextLevelBtn'),
    
    // Right Panel
    targetFrame: document.getElementById('targetFrame'),
    playerFrame: document.getElementById('playerFrame'),
    
    // Modals
    successOverlay: document.getElementById('successOverlay'),
    successCode: document.getElementById('successCode'),
    continueBtn: document.getElementById('continueBtn'),
    levelSelectModal: document.getElementById('levelSelectModal'),
    categoryTabs: document.getElementById('categoryTabs'),
    levelGrid: document.getElementById('levelGrid'),
    closeLevelSelect: document.getElementById('closeLevelSelect')
};

// ============================================
// VALIDATION HELPERS
// ============================================

/**
 * Check if a container has specific CSS properties applied
 * @param {Element} container - The container element to check
 * @param {Object} requiredStyles - Object with property:value pairs to check
 * @returns {boolean} Whether all required styles are applied
 */
function hasRequiredStyles(container, requiredStyles) {
    if (!container) return false;
    
    const computedStyle = getComputedStyle(container);
    
    for (const [property, expectedValue] of Object.entries(requiredStyles)) {
        const actualValue = computedStyle.getPropertyValue(property).trim();
        
        // Handle flexible matching for certain properties
        if (property === 'display') {
            if (actualValue !== expectedValue) return false;
        } else if (property === 'justify-content' || property === 'align-items' || property === 'align-content') {
            // Normalize values (e.g., 'center' matches 'center')
            if (actualValue !== expectedValue && actualValue !== `normal`) {
                // Some browsers might return slightly different values
                if (!actualValue.includes(expectedValue.replace('flex-', ''))) {
                    return false;
                }
            }
        } else {
            if (actualValue !== expectedValue) return false;
        }
    }
    
    return true;
}

/**
 * Compare positions of two elements with a tolerance
 * @param {Element} el1 - First element (player)
 * @param {Element} el2 - Second element (target)
 * @param {number} tolerance - Allowed difference in pixels (default 5)
 * @returns {boolean} Whether positions match within tolerance
 */
function compareElementPositions(el1, el2, tolerance = 5) {
    if (!el1 || !el2) return false;
    
    const rect1 = el1.getBoundingClientRect();
    const rect2 = el2.getBoundingClientRect();
    
    // Get parent offsets to normalize positions
    const parent1 = el1.closest('.target-frame, .player-frame');
    const parent2 = el2.closest('.target-frame, .player-frame');
    
    if (!parent1 || !parent2) return false;
    
    const parentRect1 = parent1.getBoundingClientRect();
    const parentRect2 = parent2.getBoundingClientRect();
    
    // Calculate relative positions within their respective containers
    const relX1 = rect1.left - parentRect1.left;
    const relY1 = rect1.top - parentRect1.top;
    const relX2 = rect2.left - parentRect2.left;
    const relY2 = rect2.top - parentRect2.top;
    
    const xMatch = Math.abs(relX1 - relX2) <= tolerance;
    const yMatch = Math.abs(relY1 - relY2) <= tolerance;
    
    return xMatch && yMatch;
}

/**
 * Compare dimensions of two elements
 * @param {Element} el1 - First element
 * @param {Element} el2 - Second element
 * @param {number} tolerance - Allowed difference in pixels
 * @returns {boolean} Whether dimensions match
 */
function compareElementDimensions(el1, el2, tolerance = 5) {
    if (!el1 || !el2) return false;
    
    const rect1 = el1.getBoundingClientRect();
    const rect2 = el2.getBoundingClientRect();
    
    return Math.abs(rect1.width - rect2.width) <= tolerance &&
           Math.abs(rect1.height - rect2.height) <= tolerance;
}

/**
 * Compare positions of multiple elements
 * @param {NodeList} elements1 - First set of elements
 * @param {NodeList} elements2 - Second set of elements
 * @param {number} tolerance - Allowed difference in pixels
 * @returns {boolean} Whether all positions match
 */
function compareMultipleElements(elements1, elements2, tolerance = 5) {
    // Must have elements to compare
    if (elements1.length === 0 || elements2.length === 0) return false;
    if (elements1.length !== elements2.length) return false;
    
    for (let i = 0; i < elements1.length; i++) {
        if (!compareElementPositions(elements1[i], elements2[i], tolerance)) {
            return false;
        }
    }
    return true;
}

// ============================================
// CSS INJECTION SYSTEM
// ============================================

/**
 * Sanitize and validate user CSS
 * Only allows specified properties to prevent cheating
 * 
 * @param {string} css - Raw CSS from user
 * @param {string[]} allowedProperties - List of allowed CSS properties
 * @returns {string} Sanitized CSS
 */
function sanitizeCSS(css, allowedProperties) {
    // Parse CSS declarations
    const declarations = css.split(';')
        .map(d => d.trim())
        .filter(d => d.length > 0);
    
    const validDeclarations = [];
    
    for (const declaration of declarations) {
        const colonIndex = declaration.indexOf(':');
        if (colonIndex === -1) continue;
        
        const property = declaration.substring(0, colonIndex).trim().toLowerCase();
        const value = declaration.substring(colonIndex + 1).trim();
        
        // Check if property is allowed AND value is not empty
        if (allowedProperties.includes(property) && value.length > 0) {
            validDeclarations.push(`${property}: ${value}`);
        }
    }
    
    // Return both the CSS string and the count of valid declarations
    return {
        css: validDeclarations.join(';\n'),
        validCount: validDeclarations.length
    };
}

/**
 * Inject CSS into the player frame
 * Creates or updates a <style> element with user CSS
 * 
 * @param {string} css - CSS to inject
 * @param {string} selector - Selector for the container element
 */
function injectPlayerCSS(css, selector) {
    const level = LEVELS[gameState.currentLevelIndex];
    let styleEl = elements.playerFrame.querySelector('style#player-style');
    
    if (!styleEl) {
        styleEl = document.createElement('style');
        styleEl.id = 'player-style';
        elements.playerFrame.appendChild(styleEl);
    }
    
    // Build full CSS rule - SCOPED to .player-frame to avoid conflicts
    let fullCSS = `.player-frame ${selector} { ${css} }`;
    
    // Add wrapper CSS if level has it (for grid item levels)
    if (level.containerWrapperCSS) {
        fullCSS = `.player-frame .garden { ${level.containerWrapperCSS} } ` + fullCSS;
    }
    
    styleEl.textContent = fullCSS;
}

// ============================================
// LEVEL RENDERING
// ============================================

/**
 * Render a level to both target and player frames
 * @param {number} levelIndex - Index of level to render
 */
function renderLevel(levelIndex) {
    const level = LEVELS[levelIndex];
    
    // Update header
    elements.categoryLabel.textContent = getCategoryDisplayName(level.category);
    updateProgress();
    
    // Update instructions
    elements.levelBadge.textContent = `LEVEL ${levelIndex + 1}`;
    elements.levelTitle.textContent = level.title;
    elements.levelDescription.textContent = level.description;
    
    // Update allowed properties with hover tooltips
    let propsHTML = '<span class="allowed-label">Allowed:</span>';
    level.allowedProperties.forEach(prop => {
        const usage = CSS_PROPERTY_USAGE[prop] || `${prop}: value;`;
        const escapedUsage = usage.replace(/"/g, '&quot;').replace(/\n/g, '&#10;');
        propsHTML += `<code class="property-code" data-usage="${escapedUsage}"><span class="prop-name">${prop}</span><span class="property-tooltip"><span class="tooltip-title">Usage:</span><pre>${usage}</pre></span></code>`;
    });
    elements.allowedProperties.innerHTML = propsHTML;
    
    // Update editor header to show correct selector
    const editorHeader = document.querySelector('.file-name');
    editorHeader.textContent = `${level.containerSelector} {`;
    
    // Reset hints
    gameState.currentHintIndex = 0;
    const hintsUsed = gameState.hintsUsed.get(level.id) || 0;
    elements.hintCount.textContent = Math.max(0, level.hints.length - hintsUsed);
    elements.hintDisplay.classList.remove('visible');
    elements.hintBtn.disabled = hintsUsed >= level.hints.length;
    
    // Render target frame with solution
    // IMPORTANT: CSS must be scoped to .target-frame to avoid bleeding into player frame
    elements.targetFrame.innerHTML = level.html;
    const targetStyleEl = document.createElement('style');
    let targetCSS = `.target-frame ${level.containerSelector} { ${level.targetCSS} }`;
    if (level.containerWrapperCSS) {
        targetCSS = `.target-frame .garden { ${level.containerWrapperCSS} } ` + targetCSS;
    }
    targetStyleEl.textContent = targetCSS;
    elements.targetFrame.appendChild(targetStyleEl);
    
    // Render player frame (without solution)
    // IMPORTANT: CSS must be scoped to .player-frame to avoid conflicts
    elements.playerFrame.innerHTML = level.html;
    if (level.containerWrapperCSS) {
        const wrapperStyle = document.createElement('style');
        wrapperStyle.textContent = `.player-frame .garden { ${level.containerWrapperCSS} }`;
        elements.playerFrame.appendChild(wrapperStyle);
    }
    
    // Clear editor and apply any existing content
    elements.codeEditor.value = '';
    
    // Update navigation buttons
    elements.prevLevelBtn.disabled = levelIndex === 0;
    elements.nextLevelBtn.disabled = !gameState.completedLevels.has(level.id) && 
                                      levelIndex === getHighestUnlockedLevel();
    
    // Clear success state
    elements.playerFrame.parentElement.classList.remove('success', 'error');
    elements.successOverlay.classList.remove('visible');
}

/**
 * Get display name for a category
 * @param {string} category - Category key
 * @returns {string} Display name
 */
function getCategoryDisplayName(category) {
    const names = {
        'flexbox': 'Flexbox',
        'grid': 'CSS Grid',
        'positioning': 'Positioning',
        'transforms': 'Transforms',
        'transitions': 'Transitions',
        'animations': 'Animations'
    };
    return names[category] || category;
}

/**
 * Get unique categories from levels
 * @returns {string[]} Array of category names
 */
function getCategories() {
    return [...new Set(LEVELS.map(l => l.category))];
}

/**
 * Get levels for a specific category
 * @param {string} category - Category name
 * @returns {object[]} Array of levels
 */
function getLevelsByCategory(category) {
    return LEVELS.filter(l => l.category === category);
}

/**
 * Get the highest level index the player can access
 * @returns {number} Level index
 */
function getHighestUnlockedLevel() {
    // Find the first incomplete level
    for (let i = 0; i < LEVELS.length; i++) {
        if (!gameState.completedLevels.has(LEVELS[i].id)) {
            return i;
        }
    }
    return LEVELS.length - 1;
}

/**
 * Update progress bar and level counter
 */
function updateProgress() {
    const level = LEVELS[gameState.currentLevelIndex];
    const categoryLevels = getLevelsByCategory(level.category);
    const categoryIndex = categoryLevels.findIndex(l => l.id === level.id);
    
    elements.levelCounter.textContent = `Level ${categoryIndex + 1}/${categoryLevels.length}`;
    
    // Calculate overall progress
    const completedCount = gameState.completedLevels.size;
    const totalLevels = LEVELS.length;
    const progressPercent = (completedCount / totalLevels) * 100;
    elements.progressFill.style.width = `${progressPercent}%`;
}

// ============================================
// LEVEL VALIDATION
// ============================================

/**
 * Validate the player's solution
 * Uses the level's validate function to compare results
 */
function validateSolution() {
    const level = LEVELS[gameState.currentLevelIndex];
    
    // Small delay to ensure CSS has been applied
    requestAnimationFrame(() => {
        const isCorrect = level.validate(elements.playerFrame, elements.targetFrame);
        
        if (isCorrect) {
            handleSuccess();
        } else {
            elements.playerFrame.parentElement.classList.remove('success');
            elements.playerFrame.parentElement.classList.add('error');
            
            // Remove error class after animation
            setTimeout(() => {
                elements.playerFrame.parentElement.classList.remove('error');
            }, 500);
        }
    });
}

/**
 * Handle successful level completion
 */
function handleSuccess() {
    const level = LEVELS[gameState.currentLevelIndex];
    
    // Mark level as completed
    gameState.completedLevels.add(level.id);
    saveProgress();
    
    // Update UI
    elements.playerFrame.parentElement.classList.add('success');
    elements.playerFrame.parentElement.classList.remove('error');
    
    // Show success modal
    elements.successCode.textContent = elements.codeEditor.value.trim();
    elements.successOverlay.classList.add('visible');
    
    // Enable next button
    elements.nextLevelBtn.disabled = gameState.currentLevelIndex >= LEVELS.length - 1;
    
    updateProgress();
}

// ============================================
// HINT SYSTEM
// ============================================

/**
 * Show the next hint for the current level
 */
function showHint() {
    const level = LEVELS[gameState.currentLevelIndex];
    const hintsUsed = gameState.hintsUsed.get(level.id) || 0;
    
    if (hintsUsed >= level.hints.length) return;
    
    // Show hint
    elements.hintText.textContent = level.hints[hintsUsed];
    elements.hintDisplay.classList.add('visible');
    
    // Update hints used
    gameState.hintsUsed.set(level.id, hintsUsed + 1);
    elements.hintCount.textContent = Math.max(0, level.hints.length - hintsUsed - 1);
    
    if (hintsUsed + 1 >= level.hints.length) {
        elements.hintBtn.disabled = true;
    }
    
    saveProgress();
}

// ============================================
// PROGRESS PERSISTENCE
// ============================================

/**
 * Save progress to localStorage
 */
function saveProgress() {
    const data = {
        completedLevels: Array.from(gameState.completedLevels),
        hintsUsed: Array.from(gameState.hintsUsed.entries()),
        currentLevelIndex: gameState.currentLevelIndex
    };
    localStorage.setItem('cssquest_progress', JSON.stringify(data));
}

/**
 * Load progress from localStorage
 */
function loadProgress() {
    try {
        const data = JSON.parse(localStorage.getItem('cssquest_progress'));
        if (data) {
            gameState.completedLevels = new Set(data.completedLevels || []);
            gameState.hintsUsed = new Map(data.hintsUsed || []);
            gameState.currentLevelIndex = data.currentLevelIndex || 0;
        }
    } catch (e) {
        console.warn('Could not load progress:', e);
    }
}

/**
 * Reset all progress
 */
function resetAllProgress() {
    if (confirm('Are you sure you want to reset all progress? This cannot be undone.')) {
        localStorage.removeItem('cssquest_progress');
        gameState.completedLevels.clear();
        gameState.hintsUsed.clear();
        gameState.currentLevelIndex = 0;
        renderLevel(0);
    }
}

// ============================================
// LEVEL SELECT MODAL
// ============================================

/**
 * Render the level select modal
 */
function renderLevelSelect() {
    const categories = getCategories();
    
    // Render category tabs
    let tabsHTML = '<button class="category-tab active" data-category="all">All</button>';
    categories.forEach(cat => {
        tabsHTML += `<button class="category-tab" data-category="${cat}">${getCategoryDisplayName(cat)}</button>`;
    });
    elements.categoryTabs.innerHTML = tabsHTML;
    
    // Add tab click handlers
    elements.categoryTabs.querySelectorAll('.category-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            elements.categoryTabs.querySelectorAll('.category-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            renderLevelGrid(tab.dataset.category);
        });
    });
    
    renderLevelGrid('all');
}

/**
 * Render the level grid for a category
 * @param {string} category - Category to filter by, or 'all'
 */
function renderLevelGrid(category) {
    const levels = category === 'all' ? LEVELS : getLevelsByCategory(category);
    const highestUnlocked = getHighestUnlockedLevel();
    
    let gridHTML = '';
    levels.forEach((level, idx) => {
        const globalIndex = LEVELS.indexOf(level);
        const isCompleted = gameState.completedLevels.has(level.id);
        const isCurrent = globalIndex === gameState.currentLevelIndex;
        const isLocked = globalIndex > highestUnlocked && !isCompleted;
        
        let className = 'level-item';
        if (isCompleted) className += ' completed';
        if (isCurrent) className += ' current';
        if (isLocked) className += ' locked';
        
        gridHTML += `
            <div class="${className}" data-level="${globalIndex}" ${isLocked ? 'disabled' : ''}>
                <span class="level-number">${idx + 1}</span>
                <span class="level-status"></span>
            </div>
        `;
    });
    
    elements.levelGrid.innerHTML = gridHTML;
    
    // Add click handlers
    elements.levelGrid.querySelectorAll('.level-item:not(.locked)').forEach(item => {
        item.addEventListener('click', () => {
            const levelIndex = parseInt(item.dataset.level);
            gameState.currentLevelIndex = levelIndex;
            saveProgress();
            renderLevel(levelIndex);
            closeLevelSelectModal();
        });
    });
}

/**
 * Open level select modal
 */
function openLevelSelectModal() {
    renderLevelSelect();
    elements.levelSelectModal.classList.add('visible');
}

/**
 * Close level select modal
 */
function closeLevelSelectModal() {
    elements.levelSelectModal.classList.remove('visible');
}

// ============================================
// EVENT HANDLERS
// ============================================

/**
 * Handle code editor input
 * Sanitizes CSS and injects it into the player frame
 */
function handleCodeInput() {
    const level = LEVELS[gameState.currentLevelIndex];
    const rawCSS = elements.codeEditor.value;
    
    // Sanitize and inject CSS - returns object with CSS string and count
    const { css: sanitizedCSS, validCount } = sanitizeCSS(rawCSS, level.allowedProperties);
    injectPlayerCSS(sanitizedCSS, level.containerSelector);
    
    // Store valid count for validation check
    handleCodeInput.lastValidCount = validCount;
    
    // Validate after a short delay (debounce)
    clearTimeout(handleCodeInput.timeout);
    handleCodeInput.timeout = setTimeout(() => {
        // Only validate if we have at least one valid CSS property
        if (validCount > 0) {
            validateSolution();
        } else {
            // Clear any success/error states if no valid CSS
            elements.playerFrame.parentElement.classList.remove('success', 'error');
        }
    }, 300);
}

/**
 * Navigate to next level
 */
function goToNextLevel() {
    if (gameState.currentLevelIndex < LEVELS.length - 1) {
        gameState.currentLevelIndex++;
        saveProgress();
        renderLevel(gameState.currentLevelIndex);
    }
}

/**
 * Navigate to previous level
 */
function goToPrevLevel() {
    if (gameState.currentLevelIndex > 0) {
        gameState.currentLevelIndex--;
        saveProgress();
        renderLevel(gameState.currentLevelIndex);
    }
}

/**
 * Reset current level
 */
function resetCurrentLevel() {
    elements.codeEditor.value = '';
    renderLevel(gameState.currentLevelIndex);
}

// ============================================
// INITIALIZATION
// ============================================

/**
 * Initialize the game
 */
function init() {
    // Load saved progress
    loadProgress();
    
    // Render initial level
    renderLevel(gameState.currentLevelIndex);
    
    // Set up event listeners
    elements.codeEditor.addEventListener('input', handleCodeInput);
    elements.nextLevelBtn.addEventListener('click', goToNextLevel);
    elements.prevLevelBtn.addEventListener('click', goToPrevLevel);
    elements.resetBtn.addEventListener('click', resetCurrentLevel);
    elements.hintBtn.addEventListener('click', showHint);
    elements.hintClose.addEventListener('click', () => {
        elements.hintDisplay.classList.remove('visible');
    });
    
    // Success modal
    elements.continueBtn.addEventListener('click', () => {
        elements.successOverlay.classList.remove('visible');
        goToNextLevel();
    });
    
    // Level select modal
    elements.levelSelectBtn.addEventListener('click', openLevelSelectModal);
    elements.closeLevelSelect.addEventListener('click', closeLevelSelectModal);
    elements.levelSelectModal.addEventListener('click', (e) => {
        if (e.target === elements.levelSelectModal) {
            closeLevelSelectModal();
        }
    });
    
    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        // Escape to close modals
        if (e.key === 'Escape') {
            closeLevelSelectModal();
            elements.successOverlay.classList.remove('visible');
        }
        
        // Ctrl+Enter to validate (only if we have valid CSS)
        if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
            if (handleCodeInput.lastValidCount > 0) {
                validateSolution();
            }
        }
    });
    
    // Prevent tab from leaving editor
    elements.codeEditor.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            e.preventDefault();
            const start = elements.codeEditor.selectionStart;
            const end = elements.codeEditor.selectionEnd;
            elements.codeEditor.value = 
                elements.codeEditor.value.substring(0, start) + 
                '  ' + 
                elements.codeEditor.value.substring(end);
            elements.codeEditor.selectionStart = elements.codeEditor.selectionEnd = start + 2;
            handleCodeInput();
        }
    });
}

// Start the game when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

