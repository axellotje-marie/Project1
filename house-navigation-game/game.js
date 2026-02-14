const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const TILE_SIZE = 40;
const PLAYER_SPEED = 3;

const player = {
    x: 300,
    y: 450,
    width: 40,
    height: 60,
    speed: PLAYER_SPEED,
    direction: 'down',
    moving: false,
    animationFrame: 0,
    animationCounter: 0
};

const keys = {
    ArrowUp: false,
    ArrowDown: false,
    ArrowLeft: false,
    ArrowRight: false
};

let activePostcard = null;

const destinationData = {
    canada: {
        name: 'Canada',
        photo: 'images/canada.jpeg',
        text: 'I loved my time in Vancouver because it was just so beautiful, but I absolutely adored my time in Toronto because you and I suddenly just made so much more sense. It was also really nice to see you in your own environment and I felt a lot more comfortable. For me personally, this was the moment where I saw a genuine connection and love between us. I hope I get to come visit again in the summer'
    },
    belgium: {
        name: 'Belgium',
        photo: 'images/belgium.jpeg',
        text: 'I know you have mixed feelings about Belgium, but I hope you can appreciate our culture a little (even tho it\'s basically a mix of Dutch and French culture lol). I am happy you got to see some of the major cities, but most importantly I am happy you got to know Patrick & Bie. They mean a lot to me and they told me they really like you!!\n\nYou surprising me here in Belgium is one of the most romantic things ever and I just want to thank you for coming here even tho my home is far from ideal ❤️'
    },
    denmark: {
        name: 'Denmark',
        photo: 'images/denmark.jpeg',
        text: 'Denmark feels like a fever dream. Or something that happened in a different life lol. Our relationship in Denmark was honestly so random and with ups and downs, but I am so grateful for meeting you. Since then, you have turned my world upside down, given me different perspectives and overall you have made me become a better person.'
    },
    paris: {
        name: 'Paris',
        photo: 'images/paris.jpeg',
        text: 'Bonjour mon amour\n\nParis was so so fun. And so beautiful. I had been before but this was definitely the best time I\'ve had in Paris. We\'re very good travel companions 😎 And I really enjoyed going out with you, especially that second night!\n\nSanté to many more little travels together 😚'
    },
    amsterdam: {
        name: 'Amsterdam',
        photo: 'images/amsterdam.jpeg',
        text: 'I LOVED Amsterdam with you. It was such a nice little getaway. I loved the people, I loved the atmosphere, I loved us. So peaceful and also romantic actually. The Heineken museum lol, the hotpot!!! One of the best city trips I have had so far. I often think about it. Would love to go back with you some time'
    },
    museum: {
        name: "Muj's Museum",
        photo: null, // No photo for mailbox
        text: 'Hi Muj\n\nTadaaa welcome to my secret Windsurf project.\nIt\'s kind of a game. I made a house with different rooms and a little museum of memories we have shared so far. You can just use the arrows on your keyboard to navigate through the rooms and some items in the house are clickable with your cursor, up to you to find out which ones hehe\n\nIt\'s not perfect I know but I have been too excited to show it to you. I will probably improve it further. I hope you like it! And happy valentine\'s day'
    },
    ceo: {
        name: "My bf is a CEO!!",
        photo: null, // No photo for computer screen
        text: 'I am so so proud of you for having the courage to start your own business and for sticking with it. I know it has been hard and tiring, but I believe in your success. I believe that if anyone can do it, it\'s you. You are so intelligent and the way your brain works is kind of insane to me some times. But you have so much potential.\n\nI am trying to be a supportive as I can, I hope you can feel that. But I will always be by your side to help you hold your head high ❤️'
    },
    mujtababy: {
        name: "Hi Mujtababy",
        photo: null, // No photo for girl character
        text: 'Hi baby\n\nHappy Valentine\'s Day!!\nI really love you so much. I think you are an incredible person, so funny and caring and smart. You have a very interesting personality with lots of opinions, and that\'s great. While I love knowing what is going on in your head, I would love to explore what\'s going on in your heart as well. Maybe that is something I still have to unlock.\n\nI admit our relationship takes work, but I believe it is an opportunity for both of us to grow. We are still so young and will encounter many challenges, but I think that will shape us and give us even more appreciation for each other. ❤️'
    }
};

const rooms = {
    outdoor: {
        name: 'Garden',
        x: 0,
        y: 0,
        width: 600,
        height: 600,
        color: '#7cb342',
        walls: [
            { x: 0, y: 0, width: 600, height: 24 },
            { x: 0, y: 0, width: 24, height: 600 },
            { x: 576, y: 0, width: 24, height: 600 },
            { x: 0, y: 576, width: 600, height: 24 }
        ],
        doors: [
            { x: 260, y: 24, width: 80, height: 30, toRoom: 'livingRoom', toX: 300, toY: 480 }
        ],
        furniture: [
            { x: 60, y: 60, width: 50, height: 80, color: '#558b2f', type: 'tree' },
            { x: 90, y: 125, width: 25, height: 25, color: '#ff69b4', type: 'flower' },
            { x: 120, y: 135, width: 25, height: 25, color: '#ffd700', type: 'flower' },
            { x: 105, y: 155, width: 25, height: 25, color: '#ff1493', type: 'flower' },
            { x: 135, y: 125, width: 25, height: 25, color: '#9370db', type: 'flower' },
            { x: 480, y: 150, width: 50, height: 80, color: '#558b2f', type: 'tree' },
            { x: 150, y: 380, width: 25, height: 25, color: '#ff69b4', type: 'flower' },
            { x: 190, y: 390, width: 25, height: 25, color: '#ff1493', type: 'flower' },
            { x: 135, y: 415, width: 25, height: 25, color: '#ff69b4', type: 'flower' },
            { x: 450, y: 320, width: 25, height: 25, color: '#ffd700', type: 'flower' },
            { x: 475, y: 340, width: 25, height: 25, color: '#ff69b4', type: 'flower' },
            { x: 75, y: 450, width: 50, height: 80, color: '#558b2f', type: 'tree' },
            { x: 220, y: 350, width: 25, height: 25, color: '#9370db', type: 'flower' },
            { x: 430, y: 300, width: 25, height: 25, color: '#ff6347', type: 'flower' },
            { x: 358, y: 430, width: 200, height: 140, color: '#5a5a5a', type: 'parking' },
            { x: 398, y: 465, width: 160, height: 90, color: '#1a2a3a', type: 'truck' },
            { x: 170, y: 360, width: 25, height: 25, color: '#ffd700', type: 'flower' },
            { x: 205, y: 230, width: 65, height: 95, color: '#8b4513', type: 'mailbox', clickable: true, destination: 'museum' }
        ],
        sandPath: [
            { x: 260, y: 30, width: 80, height: 45 },
            { x: 260, y: 75, width: 80, height: 45 },
            { x: 260, y: 120, width: 80, height: 45 },
            { x: 260, y: 165, width: 80, height: 45 },
            { x: 260, y: 210, width: 80, height: 45 },
            { x: 260, y: 255, width: 80, height: 45 },
            { x: 260, y: 300, width: 80, height: 45 },
            { x: 260, y: 345, width: 80, height: 45 },
            { x: 260, y: 390, width: 80, height: 45 },
            { x: 260, y: 435, width: 80, height: 45 },
            { x: 260, y: 480, width: 80, height: 45 },
            { x: 260, y: 525, width: 80, height: 45 }
        ]
    },
    livingRoom: {
        name: 'Living Room',
        x: 0,
        y: 0,
        width: 600,
        height: 600,
        color: '#cec4b8',
        walls: [
            { x: 0, y: 0, width: 260, height: 24 },
            { x: 340, y: 0, width: 260, height: 24 },
            { x: 0, y: 0, width: 24, height: 260 },
            { x: 0, y: 340, width: 24, height: 260 },
            { x: 576, y: 0, width: 24, height: 260 },
            { x: 576, y: 340, width: 24, height: 260 },
            { x: 0, y: 576, width: 600, height: 24 }
        ],
        doors: [
            { x: 260, y: 576, width: 80, height: 24, toRoom: 'outdoor', toX: 300, toY: 75 },
            { x: 576, y: 260, width: 24, height: 80, toRoom: 'kitchen', toX: 75, toY: 300 },
            { x: 0, y: 260, width: 24, height: 80, toRoom: 'office', toX: 525, toY: 300 },
            { x: 260, y: 0, width: 80, height: 24, toRoom: 'bedroom', toX: 300, toY: 500 }
        ],
        furniture: [
            { x: 50, y: 365, width: 100, height: 200, color: '#daa520', type: 'eiffeltower', walkable: true },
            { x: 75, y: 525, width: 50, height: 50, color: '#ff69b4', type: 'heartemoji', walkable: true },
            { x: 115, y: 395, width: 40, height: 40, color: '#0055a4', type: 'frenchflag', walkable: true },
            { x: 40, y: 40, width: 100, height: 100, color: '#8b7355', type: 'mountain', walkable: true },
            { x: 125, y: 35, width: 35, height: 35, color: '#87ceeb', type: 'snowflake', walkable: true },
            { x: 105, y: 80, width: 50, height: 60, color: '#228b22', type: 'evergreen', walkable: true },
            { x: 25, y: 75, width: 40, height: 40, color: '#ff0000', type: 'mapleleaf', walkable: true },
            { x: 450, y: 40, width: 100, height: 110, color: '#8b7355', type: 'castle', walkable: true },
            { x: 525, y: 75, width: 40, height: 40, color: '#8b4513', type: 'chocolate', walkable: true },
            { x: 430, y: 90, width: 40, height: 40, color: '#ffd700', type: 'fries', walkable: true },
            { x: 480, y: 110, width: 40, height: 40, color: '#ffffff', type: 'swan', walkable: true },
            { x: 450, y: 425, width: 100, height: 110, color: '#4169e1', type: 'boat', walkable: true },
            { x: 525, y: 510, width: 40, height: 40, color: '#ff69b4', type: 'tulip', walkable: true },
            { x: 415, y: 495, width: 55, height: 55, color: '#ff0000', type: 'bicycle', walkable: true },
            { x: 250, y: 250, width: 100, height: 100, color: '#ffd700', type: 'beermugs', walkable: true },
            { x: 323, y: 293, width: 50, height: 50, color: '#ff69b4', type: 'partypopper', walkable: true },
            { x: 211, y: 260, width: 50, height: 50, color: '#ff0000', type: 'rainbow', walkable: true },
            { x: 60, y: 150, width: 60, height: 20, color: '#654321', type: 'plaque', walkable: true, destination: 'canada' },
            { x: 470, y: 160, width: 60, height: 20, color: '#654321', type: 'plaque', walkable: true, destination: 'belgium' },
            { x: 270, y: 220, width: 60, height: 20, color: '#654321', type: 'plaque', walkable: true, destination: 'denmark' },
            { x: 160, y: 450, width: 60, height: 20, color: '#654321', type: 'plaque', walkable: true, destination: 'paris' },
            { x: 370, y: 450, width: 80, height: 20, color: '#654321', type: 'plaque', walkable: true, destination: 'amsterdam' }
        ]
    },
    kitchen: {
        name: 'Kitchen',
        x: 0,
        y: 0,
        width: 500,
        height: 400,
        color: '#cec4b8',
        walls: [
            { x: 0, y: 0, width: 500, height: 24 },
            { x: 0, y: 0, width: 24, height: 260 },
            { x: 0, y: 340, width: 24, height: 60 },
            { x: 476, y: 0, width: 24, height: 400 },
            { x: 0, y: 376, width: 500, height: 24 }
        ],
        doors: [
            { x: 0, y: 260, width: 24, height: 80, toRoom: 'livingRoom', toX: 525, toY: 300 }
        ],
        furniture: [
            { x: 24, y: 24, width: 60, height: 197, color: '#5c4033', type: 'leftcounter' },
            { x: 84, y: 24, width: 225, height: 60, color: '#5c4033', type: 'topcounter' },
            { x: 200, y: 280, width: 180, height: 80, color: '#5c4033', type: 'island' },
            { x: 230, y: 240, width: 35, height: 35, color: '#8b6914', type: 'stool' },
            { x: 305, y: 240, width: 35, height: 35, color: '#8b6914', type: 'stool' },
            { x: 255, y: 30, width: 48, height: 48, color: '#c0c0c0', type: 'fridge' },
            { x: 155, y: 30, width: 50, height: 48, color: '#708090', type: 'stove' },
            { x: 30, y: 100, width: 48, height: 50, color: '#d3d3d3', type: 'sink' },
            { x: 215, y: 295, width: 45, height: 35, color: '#fff', type: 'pho' },
            { x: 270, y: 295, width: 45, height: 35, color: '#8b4513', type: 'stew' },
            { x: 325, y: 295, width: 45, height: 35, color: '#fff', type: 'pancakes' },
            { x: 400, y: 280, width: 50, height: 80, color: '#654321', type: 'cupboard', walkable: false },
            { x: 407, y: 250, width: 35, height: 35, color: '#87ceeb', type: 'teapot', walkable: true },
            { x: 40, y: 170, width: 30, height: 30, color: '#8b4513', type: 'coffeecup', walkable: true },
            { x: 410, y: 30, width: 60, height: 60, color: '#228b22', type: 'pottedplant', walkable: true }
        ]
    },
    office: {
        name: 'Office',
        x: 0,
        y: 0,
        width: 600,
        height: 600,
        color: '#cec4b8',
        walls: [
            { x: 0, y: 0, width: 600, height: 24 },
            { x: 0, y: 0, width: 24, height: 600 },
            { x: 576, y: 0, width: 24, height: 260 },
            { x: 576, y: 340, width: 24, height: 260 },
            { x: 0, y: 576, width: 600, height: 24 }
        ],
        doors: [
            { x: 576, y: 260, width: 24, height: 80, toRoom: 'livingRoom', toX: 75, toY: 300 }
        ],
        furniture: [
            { x: 80, y: 50, width: 240, height: 80, color: '#f5f5dc', type: 'desk' },
            { x: 100, y: 43, width: 80, height: 60, color: '#1a1a1a', type: 'monitor', clickable: true, destination: 'ceo' },
            { x: 220, y: 53, width: 60, height: 45, color: '#1a1a1a', type: 'monitor' },
            { x: 190, y: 85, width: 50, height: 50, color: '#1a1a1a', type: 'chair' },
            { x: 420, y: 50, width: 90, height: 120, color: '#ffffff', type: 'whiteboard' },
            { x: 440, y: 430, width: 100, height: 80, color: '#c0c0c0', type: 'minifridge' },
            { x: 30, y: 480, width: 180, height: 70, color: '#1a2a3a', type: 'sofa' },
            { x: 210, y: 480, width: 50, height: 70, color: '#228b22', type: 'pottedplant' }
        ],
        walkable: [
            { x: 200, y: 260, width: 200, height: 140, type: 'rug' }
        ]
    },
    bedroom: {
        name: 'Bedroom',
        x: 0,
        y: 0,
        width: 600,
        height: 600,
        color: '#cec4b8',
        walls: [
            { x: 0, y: 0, width: 600, height: 24 },
            { x: 0, y: 0, width: 24, height: 600 },
            { x: 576, y: 0, width: 24, height: 600 },
            { x: 0, y: 576, width: 260, height: 24 },
            { x: 340, y: 576, width: 260, height: 24 }
        ],
        doors: [
            { x: 260, y: 576, width: 80, height: 24, toRoom: 'livingRoom', toX: 300, toY: 75 }
        ],
        furniture: [
            { x: 50, y: 220, width: 160, height: 140, color: '#5c4033', type: 'bed' },
            { x: 210, y: 110, width: 180, height: 40, color: '#8b6914', type: 'tvstand' },
            { x: 220, y: 50, width: 160, height: 80, color: '#5a5a5a', type: 'tv' },
            { x: 420, y: 450, width: 140, height: 100, color: '#5c4033', type: 'closet' },
            { x: 465, y: 390, width: 50, height: 60, color: '#ffb6c1', type: 'vase' },
            { x: 400, y: 90, width: 40, height: 60, color: '#228b22', type: 'pottedplant' },
            { x: 80, y: 440, width: 40, height: 60, color: '#ffd1dc', type: 'girl', clickable: true, destination: 'mujtababy' },
            { x: 300, y: 530, width: 20, height: 20, color: '#ff1493', type: 'heart' },
            { x: 300, y: 490, width: 20, height: 20, color: '#ff69b4', type: 'heart' },
            { x: 300, y: 450, width: 20, height: 20, color: '#ff1493', type: 'heart' },
            { x: 300, y: 410, width: 20, height: 20, color: '#ff69b4', type: 'heart' },
            { x: 300, y: 370, width: 20, height: 20, color: '#ff1493', type: 'heart' },
            { x: 300, y: 330, width: 20, height: 20, color: '#ff69b4', type: 'heart' },
            { x: 300, y: 290, width: 20, height: 20, color: '#ff1493', type: 'heart' },
            { x: 260, y: 290, width: 20, height: 20, color: '#ff69b4', type: 'heart' },
            { x: 220, y: 290, width: 20, height: 20, color: '#ff1493', type: 'heart' }
        ]
    }
};

let currentRoom = 'outdoor';

function drawPlayer() {
    ctx.save();
    
    ctx.fillStyle = '#1a1a1a';
    ctx.fillRect(player.x + 11, player.y, 18, 10);
    ctx.fillRect(player.x + 9, player.y + 3, 5, 7);
    ctx.fillRect(player.x + 26, player.y + 3, 5, 7);
    ctx.fillRect(player.x + 13, player.y + 2, 4, 6);
    ctx.fillRect(player.x + 23, player.y + 2, 4, 6);
    
    ctx.fillStyle = '#d4a88c';
    ctx.fillRect(player.x + 8, player.y + 10, 24, 18);
    
    ctx.fillStyle = '#1a1a1a';
    ctx.fillRect(player.x + 12, player.y + 14, 5, 4);
    ctx.fillRect(player.x + 23, player.y + 14, 5, 4);
    
    ctx.fillStyle = '#e8d5b7';
    ctx.fillRect(player.x + 8, player.y + 28, 24, 18);
    
    ctx.fillStyle = '#a9a9a9';
    ctx.strokeStyle = '#a9a9a9';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(player.x + 20, player.y + 28, 6, 0, Math.PI, false);
    ctx.stroke();
    
    ctx.fillStyle = '#4169e1';
    ctx.fillRect(player.x + 10, player.y + 46, 8, 14);
    ctx.fillRect(player.x + 22, player.y + 46, 8, 14);
    
    ctx.fillStyle = '#2c5aa0';
    ctx.fillRect(player.x + 11, player.y + 48, 2, 10);
    ctx.fillRect(player.x + 23, player.y + 48, 2, 10);
    
    if (player.direction === 'left' || player.direction === 'right') {
        ctx.fillStyle = '#d4a88c';
        const armX = player.direction === 'left' ? player.x + 2 : player.x + 30;
        ctx.fillRect(armX, player.y + 32, 6, 8);
        
        ctx.fillStyle = '#e8d5b7';
        ctx.fillRect(armX, player.y + 32, 6, 6);
    }
    
    ctx.restore();
}

function drawRoom() {
    const room = rooms[currentRoom];
    
    ctx.fillStyle = room.color;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    if (room.sandPath) {
        room.sandPath.forEach(path => {
            ctx.fillStyle = '#b8a890';
            ctx.fillRect(path.x, path.y, path.width, path.height);
            ctx.fillStyle = '#a89880';
            ctx.fillRect(path.x + 4, path.y + 4, path.width - 8, path.height - 8);
        });
    }
    
    if (room.walkable) {
        room.walkable.forEach(item => {
            if (item.type === 'rug') {
                ctx.fillStyle = '#0d1520';
                ctx.fillRect(item.x, item.y, item.width, item.height);
                ctx.fillStyle = '#1a2a3a';
                ctx.fillRect(item.x + 5, item.y + 5, item.width - 10, item.height - 10);
                ctx.fillStyle = '#2a3a4a';
                ctx.fillRect(item.x + 8, item.y + 8, item.width - 16, item.height - 16);
                ctx.fillStyle = '#ffffff';
                ctx.font = 'bold 24px Arial';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText('XYNTH', item.x + item.width/2, item.y + item.height/2);
            }
        });
    }
    
    room.furniture.forEach(furniture => {
        if (furniture.type === 'tree') {
            ctx.fillStyle = '#654321';
            ctx.fillRect(furniture.x + furniture.width/2 - 6, furniture.y + furniture.height - 25, 12, 25);
            
            const centerX = furniture.x + furniture.width/2;
            const topY = furniture.y + furniture.height - 25;
            
            for (let i = 0; i < 8; i++) {
                const angle = (Math.PI * 2 / 8) * i;
                const leafX = centerX + Math.cos(angle) * 15;
                const leafY = topY - 10 + Math.sin(angle) * 15;
                
                ctx.fillStyle = i % 2 === 0 ? '#3a6b1f' : '#2d5016';
                ctx.beginPath();
                ctx.arc(leafX, leafY, 8, 0, Math.PI * 2);
                ctx.fill();
            }
            
            ctx.fillStyle = '#4a7c1f';
            ctx.beginPath();
            ctx.arc(centerX, topY - 10, 12, 0, Math.PI * 2);
            ctx.fill();
            
        } else if (furniture.type === 'flower') {
            const centerX = furniture.x + furniture.width/2;
            const centerY = furniture.y + 12;
            
            ctx.fillStyle = '#2d5016';
            ctx.fillRect(centerX - 2, centerY, 4, 15);
            
            ctx.fillStyle = '#228b22';
            ctx.beginPath();
            ctx.ellipse(centerX - 6, centerY + 5, 4, 2, -Math.PI / 4, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.ellipse(centerX + 6, centerY + 8, 4, 2, Math.PI / 4, 0, Math.PI * 2);
            ctx.fill();
            
            for (let i = 0; i < 5; i++) {
                const angle = (Math.PI * 2 / 5) * i - Math.PI / 2;
                const petalX = centerX + Math.cos(angle) * 7;
                const petalY = centerY + Math.sin(angle) * 7;
                
                ctx.fillStyle = furniture.color;
                ctx.beginPath();
                ctx.ellipse(petalX, petalY, 5, 3, angle, 0, Math.PI * 2);
                ctx.fill();
            }
            
            ctx.fillStyle = '#ffd700';
            ctx.beginPath();
            ctx.arc(centerX, centerY, 3, 0, Math.PI * 2);
            ctx.fill();
            
        } else if (furniture.type === 'mailbox') {
            ctx.fillStyle = '#654321';
            ctx.fillRect(furniture.x + furniture.width/2 - 4, furniture.y + 35, 8, 45);
            
            ctx.fillStyle = '#8b4513';
            ctx.fillRect(furniture.x, furniture.y + 5, furniture.width, 30);
            
            ctx.fillStyle = '#a0522d';
            ctx.fillRect(furniture.x, furniture.y, furniture.width, 8);
            ctx.fillRect(furniture.x + 2, furniture.y - 2, furniture.width - 4, 4);
            
            ctx.fillStyle = '#fff';
            ctx.font = 'bold 9px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText("Muj's", furniture.x + furniture.width/2, furniture.y + 15);
            ctx.fillText("Museum", furniture.x + furniture.width/2, furniture.y + 25);
            ctx.textAlign = 'left';
            ctx.textBaseline = 'alphabetic';
            
        } else if (furniture.type === 'parking') {
            ctx.fillStyle = '#4a4a4a';
            ctx.fillRect(furniture.x, furniture.y, furniture.width, furniture.height);
            
            ctx.strokeStyle = '#c0c0c0';
            ctx.lineWidth = 2;
            ctx.setLineDash([8, 6]);
            ctx.strokeRect(furniture.x + 15, furniture.y + 15, furniture.width - 30, furniture.height - 30);
            ctx.setLineDash([]);
            
        } else if (furniture.type === 'truck') {
            ctx.fillStyle = furniture.color;
            ctx.fillRect(furniture.x + 10, furniture.y + 20, 110, 35);
            
            ctx.fillStyle = '#0d1520';
            ctx.fillRect(furniture.x + 25, furniture.y, 45, 25);
            
            ctx.fillStyle = '#87ceeb';
            ctx.fillRect(furniture.x + 28, furniture.y + 3, 18, 18);
            ctx.fillRect(furniture.x + 49, furniture.y + 3, 18, 18);
            
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(furniture.x + 5, furniture.y + 20, 8, 18);
            ctx.fillRect(furniture.x + 5, furniture.y + 52, 115, 5);
            
            ctx.fillStyle = '#1a1a1a';
            ctx.beginPath();
            ctx.arc(furniture.x + 35, furniture.y + 57, 11, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#4a4a4a';
            ctx.beginPath();
            ctx.arc(furniture.x + 35, furniture.y + 57, 7, 0, Math.PI * 2);
            ctx.fill();
            
            ctx.fillStyle = '#1a1a1a';
            ctx.beginPath();
            ctx.arc(furniture.x + 95, furniture.y + 57, 11, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#4a4a4a';
            ctx.beginPath();
            ctx.arc(furniture.x + 95, furniture.y + 57, 7, 0, Math.PI * 2);
            ctx.fill();
            
        } else if (furniture.type === 'rug') {
            ctx.fillStyle = '#8b4513';
            ctx.fillRect(furniture.x, furniture.y, furniture.width, furniture.height);
            
            ctx.fillStyle = '#1a1a1a';
            const cx = furniture.x + furniture.width/2;
            const cy = furniture.y + furniture.height/2;
            ctx.beginPath();
            ctx.moveTo(cx - 30, cy - 15);
            ctx.lineTo(cx - 15, cy - 25);
            ctx.lineTo(cx - 5, cy - 15);
            ctx.lineTo(cx, cy);
            ctx.lineTo(cx - 15, cy + 10);
            ctx.lineTo(cx - 30, cy - 5);
            ctx.closePath();
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(cx + 30, cy - 15);
            ctx.lineTo(cx + 15, cy - 25);
            ctx.lineTo(cx + 5, cy - 15);
            ctx.lineTo(cx, cy);
            ctx.lineTo(cx + 15, cy + 10);
            ctx.lineTo(cx + 30, cy - 5);
            ctx.closePath();
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx - 15, cy + 30);
            ctx.lineTo(cx, cy + 20);
            ctx.lineTo(cx + 15, cy + 30);
            ctx.closePath();
            ctx.fill();
            
        } else if (furniture.type === 'desk') {
            ctx.fillStyle = '#a89880';
            ctx.fillRect(furniture.x + 15, furniture.y + 50, 15, 30);
            ctx.fillRect(furniture.x + furniture.width - 30, furniture.y + 50, 15, 30);
            ctx.fillStyle = '#c9b8a0';
            ctx.fillRect(furniture.x + 17, furniture.y + 50, 11, 30);
            ctx.fillRect(furniture.x + furniture.width - 28, furniture.y + 50, 11, 30);
            ctx.fillStyle = furniture.color;
            ctx.fillRect(furniture.x, furniture.y + 45, furniture.width, 10);
            ctx.fillStyle = '#e8dcc8';
            ctx.fillRect(furniture.x, furniture.y + 43, furniture.width, 5);
            ctx.fillStyle = '#d4c5b0';
            ctx.fillRect(furniture.x + 4, furniture.y + 45, furniture.width - 4, 10);
            ctx.fillStyle = '#c9b8a0';
            ctx.fillRect(furniture.x + furniture.width - 4, furniture.y + 45, 4, 10);
            
        } else if (furniture.type === 'chair') {
            ctx.fillStyle = furniture.color;
            ctx.fillRect(furniture.x + 5, furniture.y + 5, 10, 35);
            ctx.fillStyle = '#0d0d0d';
            ctx.fillRect(furniture.x + 6, furniture.y + 6, 8, 33);
            ctx.fillStyle = furniture.color;
            ctx.fillRect(furniture.x + 5, furniture.y + 30, 35, 12);
            ctx.fillStyle = '#0d0d0d';
            ctx.fillRect(furniture.x + 6, furniture.y + 31, 33, 10);
            ctx.fillStyle = '#3a3a3a';
            ctx.fillRect(furniture.x + 10, furniture.y + 42, 4, 6);
            ctx.fillRect(furniture.x + 30, furniture.y + 42, 4, 6);
            
        } else if (furniture.type === 'pctower') {
            ctx.fillStyle = '#1a1a1a';
            ctx.fillRect(furniture.x + 2, furniture.y + 2, furniture.width, furniture.height);
            ctx.fillStyle = furniture.color;
            ctx.fillRect(furniture.x, furniture.y, furniture.width, furniture.height);
            ctx.fillStyle = '#3a3a3a';
            ctx.fillRect(furniture.x + 3, furniture.y + 3, furniture.width - 6, furniture.height - 6);
            ctx.fillStyle = '#1a1a1a';
            ctx.fillRect(furniture.x + furniture.width - 5, furniture.y + 3, 3, furniture.height - 6);
            ctx.fillStyle = '#00ff00';
            ctx.fillRect(furniture.x + 8, furniture.y + 10, 4, 4);
            ctx.fillStyle = '#ff0000';
            ctx.fillRect(furniture.x + 8, furniture.y + 18, 4, 4);
            ctx.fillStyle = '#555555';
            ctx.fillRect(furniture.x + 8, furniture.y + 30, furniture.width - 16, 3);
            ctx.fillRect(furniture.x + 8, furniture.y + 36, furniture.width - 16, 3);
            
        } else if (furniture.type === 'monitor') {
            if (furniture.width > 70) {
                ctx.fillStyle = '#2a2a2a';
                ctx.fillRect(furniture.x + 15, furniture.y + furniture.height - 8, 6, 8);
                ctx.fillRect(furniture.x + furniture.width - 21, furniture.y + furniture.height - 8, 6, 8);
                ctx.fillStyle = '#3a3a3a';
                ctx.fillRect(furniture.x + 16, furniture.y + furniture.height - 8, 4, 8);
                ctx.fillRect(furniture.x + furniture.width - 20, furniture.y + furniture.height - 8, 4, 8);
            }
            ctx.fillStyle = '#1a1a1a';
            ctx.fillRect(furniture.x + 2, furniture.y + 2, furniture.width, furniture.height - 10);
            ctx.fillStyle = furniture.color;
            ctx.fillRect(furniture.x, furniture.y, furniture.width, furniture.height - 10);
            ctx.fillStyle = '#87ceeb';
            ctx.fillRect(furniture.x + 3, furniture.y + 3, furniture.width - 6, furniture.height - 16);
            ctx.fillStyle = '#6495ed';
            ctx.fillRect(furniture.x + 5, furniture.y + 5, furniture.width - 10, furniture.height - 20);
            ctx.fillStyle = '#1a1a1a';
            ctx.fillRect(furniture.x + furniture.width - 5, furniture.y + 3, 3, furniture.height - 16);
            ctx.fillStyle = '#2a2a2a';
            ctx.fillRect(furniture.x + furniture.width/2 - 3, furniture.y + furniture.height - 10, 6, 3);
            
            // Add '!' emoji on clickable monitor
            if (furniture.clickable) {
                ctx.font = '30px Arial';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText('❗', furniture.x + furniture.width/2, furniture.y + (furniture.height - 10)/2);
            }
            
        } else if (furniture.type === 'zzplant') {
            const centerX = furniture.x + furniture.width/2;
            const potBottom = furniture.y + furniture.height;
            const potTop = furniture.y + furniture.height - 30;
            ctx.fillStyle = '#654321';
            ctx.beginPath();
            ctx.moveTo(centerX - 12, potBottom);
            ctx.lineTo(centerX - 8, potTop);
            ctx.lineTo(centerX + 8, potTop);
            ctx.lineTo(centerX + 12, potBottom);
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = '#3a6b1f';
            ctx.fillRect(centerX - 3, potTop - 25, 6, 25);
            for (let i = 0; i < 8; i++) {
                const angle = (Math.PI * 2 / 8) * i;
                const leafX = centerX + Math.cos(angle) * 18;
                const leafY = potTop - 12 + Math.sin(angle) * 18;
                ctx.fillStyle = i % 2 === 0 ? '#3a6b1f' : '#2d5016';
                ctx.beginPath();
                ctx.arc(leafX, leafY, 10, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.fillStyle = '#4a7c1f';
            ctx.beginPath();
            ctx.arc(centerX, potTop - 12, 14, 0, Math.PI * 2);
            ctx.fill();
            
        } else if (furniture.type === 'minifridge') {
            ctx.fillStyle = '#909090';
            ctx.fillRect(furniture.x + 3, furniture.y + 3, furniture.width, furniture.height);
            ctx.fillStyle = furniture.color;
            ctx.fillRect(furniture.x, furniture.y, furniture.width, furniture.height);
            ctx.fillStyle = '#d3d3d3';
            ctx.fillRect(furniture.x + 4, furniture.y + 4, furniture.width - 8, furniture.height - 8);
            ctx.fillStyle = '#a9a9a9';
            ctx.fillRect(furniture.x + furniture.width - 6, furniture.y + 4, 4, furniture.height - 8);
            const drawBottle = (x, y, color, darkColor) => {
                ctx.fillStyle = color;
                ctx.beginPath();
                ctx.moveTo(x + 5, y);
                ctx.lineTo(x + 11, y);
                ctx.lineTo(x + 11, y + 3);
                ctx.lineTo(x + 14, y + 5);
                ctx.arcTo(x + 16, y + 6, x + 16, y + 8, 2);
                ctx.lineTo(x + 16, y + 22);
                ctx.arcTo(x + 16, y + 24, x + 14, y + 24, 2);
                ctx.lineTo(x + 2, y + 24);
                ctx.arcTo(x, y + 24, x, y + 22, 2);
                ctx.lineTo(x, y + 8);
                ctx.arcTo(x, y + 6, x + 2, y + 5, 2);
                ctx.lineTo(x + 5, y + 3);
                ctx.lineTo(x + 5, y);
                ctx.closePath();
                ctx.fill();
                ctx.fillStyle = darkColor;
                ctx.fillRect(x + 6, y, 4, 2);
                ctx.fillRect(x + 2, y + 6, 12, 16);
            };
            drawBottle(furniture.x + 12, furniture.y + 15, '#ff8c00', '#cc7000');
            drawBottle(furniture.x + 35, furniture.y + 15, '#8b6914', '#6b5010');
            ctx.fillStyle = '#4CAF50';
            ctx.beginPath();
            ctx.arc(furniture.x + 66, furniture.y + 27, 10, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#45a049';
            ctx.beginPath();
            ctx.arc(furniture.x + 66, furniture.y + 27, 8, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#8B4513';
            ctx.fillRect(furniture.x + 65, furniture.y + 16, 2, 4);
            ctx.fillStyle = '#f0f0f0';
            ctx.fillRect(furniture.x + 10, furniture.y + 45, furniture.width - 20, 4);
            
        } else if (furniture.type === 'whiteboard') {
            ctx.fillStyle = '#2a2a2a';
            ctx.fillRect(furniture.x + 10, furniture.y + furniture.height - 25, 8, 25);
            ctx.fillRect(furniture.x + furniture.width - 18, furniture.y + furniture.height - 25, 8, 25);
            ctx.fillStyle = '#3a3a3a';
            ctx.fillRect(furniture.x + 12, furniture.y + furniture.height - 25, 4, 25);
            ctx.fillRect(furniture.x + furniture.width - 16, furniture.y + furniture.height - 25, 4, 25);
            ctx.fillStyle = '#d3d3d3';
            ctx.fillRect(furniture.x + 2, furniture.y + 2, furniture.width, furniture.height - 30);
            ctx.fillStyle = furniture.color;
            ctx.fillRect(furniture.x, furniture.y, furniture.width, furniture.height - 30);
            ctx.fillStyle = '#f5f5f5';
            ctx.fillRect(furniture.x + 3, furniture.y + 3, furniture.width - 6, furniture.height - 36);
            ctx.fillStyle = '#c0c0c0';
            ctx.fillRect(furniture.x + furniture.width - 5, furniture.y + 3, 3, furniture.height - 36);
            ctx.fillStyle = '#333333';
            ctx.font = 'bold 11px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'top';
            ctx.fillText('xynth ideas', furniture.x + furniture.width/2, furniture.y + 10);
            ctx.fillText('...', furniture.x + furniture.width/2, furniture.y + 26);
            
        } else if (furniture.type === 'sofa') {
            const drawRoundedRect = (x, y, w, h, r) => {
                ctx.beginPath();
                ctx.moveTo(x + r, y);
                ctx.lineTo(x + w - r, y);
                ctx.arcTo(x + w, y, x + w, y + r, r);
                ctx.lineTo(x + w, y + h - r);
                ctx.arcTo(x + w, y + h, x + w - r, y + h, r);
                ctx.lineTo(x + r, y + h);
                ctx.arcTo(x, y + h, x, y + h - r, r);
                ctx.lineTo(x, y + r);
                ctx.arcTo(x, y, x + r, y, r);
                ctx.closePath();
                ctx.fill();
            };
            const drawSelectiveRoundedRect = (x, y, w, h, r, corners) => {
                ctx.beginPath();
                ctx.moveTo(x + (corners.tl ? r : 0), y);
                ctx.lineTo(x + w - (corners.tr ? r : 0), y);
                if (corners.tr) ctx.arcTo(x + w, y, x + w, y + r, r);
                else ctx.lineTo(x + w, y);
                ctx.lineTo(x + w, y + h - (corners.br ? r : 0));
                if (corners.br) ctx.arcTo(x + w, y + h, x + w - r, y + h, r);
                else ctx.lineTo(x + w, y + h);
                ctx.lineTo(x + (corners.bl ? r : 0), y + h);
                if (corners.bl) ctx.arcTo(x, y + h, x, y + h - r, r);
                else ctx.lineTo(x, y + h);
                ctx.lineTo(x, y + (corners.tl ? r : 0));
                if (corners.tl) ctx.arcTo(x, y, x + r, y, r);
                else ctx.lineTo(x, y);
                ctx.closePath();
                ctx.fill();
            };
            ctx.fillStyle = '#1a2a3a';
            drawSelectiveRoundedRect(furniture.x + 2, furniture.y + 2, furniture.width, furniture.height, 5, {tl: false, tr: true, br: true, bl: true});
            ctx.fillStyle = '#2a3a4a';
            drawSelectiveRoundedRect(furniture.x, furniture.y, furniture.width, furniture.height, 5, {tl: false, tr: true, br: true, bl: true});
            ctx.fillStyle = '#1a2a3a';
            ctx.fillRect(furniture.x + 3, furniture.y + furniture.height - 15, furniture.width - 6, 12);
            ctx.fillRect(furniture.x + 3, furniture.y + 3, 12, furniture.height - 6);
            ctx.fillRect(furniture.x + furniture.width - 5, furniture.y + 3, 3, furniture.height - 6);
            ctx.fillStyle = '#3a4a5a';
            drawRoundedRect(furniture.x + 18, furniture.y + 10, 48, 38, 8);
            drawRoundedRect(furniture.x + 18 + 52, furniture.y + 10, 48, 38, 8);
            drawRoundedRect(furniture.x + 18 + 104, furniture.y + 10, 48, 38, 8);
            ctx.fillStyle = '#243544';
            drawRoundedRect(furniture.x + 20, furniture.y + 12, 44, 34, 7);
            drawRoundedRect(furniture.x + 20 + 52, furniture.y + 12, 44, 34, 7);
            drawRoundedRect(furniture.x + 20 + 104, furniture.y + 12, 44, 34, 7);
            ctx.fillStyle = '#1a2a3a';
            drawSelectiveRoundedRect(furniture.x, furniture.y - 90, 70, 90, 5, {tl: true, tr: true, br: false, bl: false});
            ctx.fillStyle = '#2a3a4a';
            drawSelectiveRoundedRect(furniture.x, furniture.y - 90, 70, 90, 5, {tl: true, tr: true, br: false, bl: false});
            ctx.fillStyle = '#1a2a3a';
            ctx.fillRect(furniture.x + 3, furniture.y - 90, 12, 93);
            ctx.fillRect(furniture.x + 3, furniture.y - 90, 64, 2);
            ctx.fillStyle = '#3a4a5a';
            drawRoundedRect(furniture.x + 18, furniture.y - 86, 48, 38, 8);
            drawRoundedRect(furniture.x + 18, furniture.y - 43, 48, 38, 8);
            ctx.fillStyle = '#243544';
            drawRoundedRect(furniture.x + 20, furniture.y - 84, 44, 34, 7);
            drawRoundedRect(furniture.x + 20, furniture.y - 41, 44, 34, 7);
            
        } else if (furniture.type === 'bed') {
            const drawRoundedRect = (x, y, w, h, r) => {
                ctx.beginPath();
                ctx.moveTo(x + r, y);
                ctx.lineTo(x + w - r, y);
                ctx.arcTo(x + w, y, x + w, y + r, r);
                ctx.lineTo(x + w, y + h - r);
                ctx.arcTo(x + w, y + h, x + w - r, y + h, r);
                ctx.lineTo(x + r, y + h);
                ctx.arcTo(x, y + h, x, y + h - r, r);
                ctx.lineTo(x, y + r);
                ctx.arcTo(x, y, x + r, y, r);
                ctx.closePath();
                ctx.fill();
            };
            ctx.fillStyle = '#4a3520';
            ctx.fillRect(furniture.x + 2, furniture.y + 2, furniture.width, furniture.height);
            ctx.fillStyle = furniture.color;
            ctx.fillRect(furniture.x, furniture.y, furniture.width, furniture.height);
            ctx.fillStyle = '#6b4f3a';
            ctx.fillRect(furniture.x + 3, furniture.y + 3, furniture.width - 6, furniture.height - 6);
            ctx.fillStyle = '#7a5f4a';
            ctx.fillRect(furniture.x + 3, furniture.y + 3, 42, furniture.height - 6);
            ctx.fillStyle = '#4a3520';
            ctx.fillRect(furniture.x + 3, furniture.y + furniture.height - 6, furniture.width - 6, 3);
            ctx.fillRect(furniture.x + furniture.width - 6, furniture.y + 3, 3, furniture.height - 6);
            ctx.fillStyle = '#5a6a7a';
            ctx.beginPath();
            ctx.ellipse(furniture.x + 26, furniture.y + 41, 12, 20, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.ellipse(furniture.x + 26, furniture.y + furniture.height - 39, 12, 20, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#3a4a5a';
            ctx.beginPath();
            ctx.ellipse(furniture.x + 25, furniture.y + 40, 12, 20, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.ellipse(furniture.x + 25, furniture.y + furniture.height - 40, 12, 20, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#243544';
            ctx.beginPath();
            ctx.ellipse(furniture.x + 25, furniture.y + 40, 10, 18, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.ellipse(furniture.x + 25, furniture.y + furniture.height - 40, 10, 18, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#1a2a3a';
            ctx.fillRect(furniture.x + furniture.width - 5, furniture.y + 5, 5, furniture.height - 10);
            ctx.fillStyle = '#3a4a5a';
            drawRoundedRect(furniture.x + 45, furniture.y + 5, furniture.width - 50, furniture.height - 10, 5);
            ctx.fillStyle = '#2a3a4a';
            drawRoundedRect(furniture.x + 46, furniture.y + 6, furniture.width - 52, furniture.height - 12, 4);
            ctx.fillStyle = '#1a2a3a';
            drawRoundedRect(furniture.x + 47, furniture.y + 7, furniture.width - 54, furniture.height - 14, 3);
            
        } else if (furniture.type === 'tvstand') {
            ctx.fillStyle = '#4a3520';
            ctx.fillRect(furniture.x + 2, furniture.y + 2, furniture.width, furniture.height);
            ctx.fillStyle = '#5c4033';
            ctx.fillRect(furniture.x, furniture.y, furniture.width, furniture.height);
            ctx.fillStyle = '#6b4f3a';
            ctx.fillRect(furniture.x + 3, furniture.y + 3, furniture.width - 6, furniture.height - 6);
            ctx.fillStyle = '#4a3520';
            ctx.fillRect(furniture.x + furniture.width/2 - 15, furniture.y + furniture.height, 8, 8);
            ctx.fillRect(furniture.x + furniture.width/2 + 7, furniture.y + furniture.height, 8, 8);
            
        } else if (furniture.type === 'closet') {
            ctx.fillStyle = '#4a3520';
            ctx.fillRect(furniture.x + 2, furniture.y + 2, furniture.width, furniture.height);
            ctx.fillStyle = furniture.color;
            ctx.fillRect(furniture.x, furniture.y, furniture.width, furniture.height);
            ctx.fillStyle = '#6b4f3a';
            ctx.fillRect(furniture.x + 3, furniture.y + 3, furniture.width - 6, furniture.height - 6);
            ctx.strokeStyle = '#4a3520';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(furniture.x + furniture.width/2, furniture.y + 3);
            ctx.lineTo(furniture.x + furniture.width/2, furniture.y + furniture.height - 3);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(furniture.x + 3, furniture.y + furniture.height/2);
            ctx.lineTo(furniture.x + furniture.width - 3, furniture.y + furniture.height/2);
            ctx.stroke();
            ctx.fillStyle = '#8b6914';
            ctx.beginPath();
            ctx.arc(furniture.x + furniture.width/4, furniture.y + furniture.height/4, 4, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(furniture.x + 3*furniture.width/4, furniture.y + furniture.height/4, 4, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(furniture.x + furniture.width/4, furniture.y + 3*furniture.height/4, 4, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(furniture.x + 3*furniture.width/4, furniture.y + 3*furniture.height/4, 4, 0, Math.PI * 2);
            ctx.fill();
            
        } else if (furniture.type === 'heart') {
            ctx.fillStyle = furniture.color;
            ctx.beginPath();
            const x = furniture.x + furniture.width/2;
            const y = furniture.y + furniture.height/2;
            const size = furniture.width/2;
            ctx.moveTo(x, y + size/2);
            ctx.bezierCurveTo(x - size, y - size/2, x - size*1.5, y + size/2, x, y + size*1.5);
            ctx.bezierCurveTo(x + size*1.5, y + size/2, x + size, y - size/2, x, y + size/2);
            ctx.closePath();
            ctx.fill();
            
        } else if (furniture.type === 'girl') {
            ctx.fillStyle = '#8b4513';
            ctx.fillRect(furniture.x + 13, furniture.y, 14, 8);
            ctx.fillRect(furniture.x + 6, furniture.y + 5, 9, 23);
            ctx.fillRect(furniture.x + 25, furniture.y + 5, 9, 23);
            ctx.fillRect(furniture.x + 4, furniture.y + 10, 11, 18);
            ctx.fillRect(furniture.x + 25, furniture.y + 10, 11, 18);
            ctx.fillRect(furniture.x + 3, furniture.y + 18, 12, 10);
            ctx.fillRect(furniture.x + 25, furniture.y + 18, 12, 10);
            ctx.fillStyle = '#f5d5c8';
            ctx.fillRect(furniture.x + 10, furniture.y + 10, 20, 14);
            ctx.fillStyle = '#6495ed';
            ctx.fillRect(furniture.x + 13, furniture.y + 14, 4, 3);
            ctx.fillRect(furniture.x + 23, furniture.y + 14, 4, 3);
            ctx.fillStyle = '#f5d5c8';
            ctx.fillRect(furniture.x + 10, furniture.y + 24, 20, 6);
            ctx.fillStyle = '#ff69b4';
            ctx.fillRect(furniture.x + 8, furniture.y + 28, 24, 14);
            ctx.fillStyle = '#ff1493';
            ctx.fillRect(furniture.x + 9, furniture.y + 29, 22, 12);
            ctx.fillStyle = '#4169e1';
            ctx.fillRect(furniture.x + 10, furniture.y + 42, 8, 18);
            ctx.fillRect(furniture.x + 22, furniture.y + 42, 8, 18);
            ctx.fillStyle = '#2c5aa0';
            ctx.fillRect(furniture.x + 11, furniture.y + 44, 2, 14);
            ctx.fillRect(furniture.x + 23, furniture.y + 44, 2, 14);
            
        } else if (furniture.type === 'vase') {
            ctx.fillStyle = '#6b5a45';
            ctx.beginPath();
            ctx.moveTo(furniture.x + furniture.width/2 - 15, furniture.y + furniture.height);
            ctx.lineTo(furniture.x + furniture.width/2 - 20, furniture.y + furniture.height - 20);
            ctx.lineTo(furniture.x + furniture.width/2 - 18, furniture.y + furniture.height - 40);
            ctx.lineTo(furniture.x + furniture.width/2 - 10, furniture.y + 10);
            ctx.lineTo(furniture.x + furniture.width/2 + 10, furniture.y + 10);
            ctx.lineTo(furniture.x + furniture.width/2 + 18, furniture.y + furniture.height - 40);
            ctx.lineTo(furniture.x + furniture.width/2 + 20, furniture.y + furniture.height - 20);
            ctx.lineTo(furniture.x + furniture.width/2 + 15, furniture.y + furniture.height);
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = furniture.color;
            ctx.beginPath();
            ctx.moveTo(furniture.x + furniture.width/2 - 14, furniture.y + furniture.height);
            ctx.lineTo(furniture.x + furniture.width/2 - 19, furniture.y + furniture.height - 20);
            ctx.lineTo(furniture.x + furniture.width/2 - 17, furniture.y + furniture.height - 40);
            ctx.lineTo(furniture.x + furniture.width/2 - 9, furniture.y + 10);
            ctx.lineTo(furniture.x + furniture.width/2 + 9, furniture.y + 10);
            ctx.lineTo(furniture.x + furniture.width/2 + 17, furniture.y + furniture.height - 40);
            ctx.lineTo(furniture.x + furniture.width/2 + 19, furniture.y + furniture.height - 20);
            ctx.lineTo(furniture.x + furniture.width/2 + 14, furniture.y + furniture.height);
            ctx.closePath();
            ctx.fill();
            const flowerColors = ['#dc143c', '#9370db', '#ff8c00'];
            const flowerPositions = [-12, 0, 12];
            for (let i = 0; i < 3; i++) {
                const centerX = furniture.x + furniture.width/2 + flowerPositions[i];
                const centerY = furniture.y + 15;
                ctx.fillStyle = flowerColors[i];
                for (let p = 0; p < 6; p++) {
                    const angle = (p * Math.PI * 2) / 6;
                    const petalX = centerX + Math.cos(angle) * 7;
                    const petalY = centerY + Math.sin(angle) * 7;
                    ctx.beginPath();
                    ctx.arc(petalX, petalY, 4.5, 0, Math.PI * 2);
                    ctx.fill();
                }
                ctx.fillStyle = '#ffd700';
                ctx.beginPath();
                ctx.arc(centerX, centerY, 4, 0, Math.PI * 2);
                ctx.fill();
            }
            
        } else if (furniture.type === 'tv') {
            ctx.fillStyle = '#3a3a3a';
            ctx.fillRect(furniture.x + 2, furniture.y + 2, furniture.width, furniture.height);
            ctx.fillStyle = furniture.color;
            ctx.fillRect(furniture.x, furniture.y, furniture.width, furniture.height);
            ctx.fillStyle = '#1a1a1a';
            ctx.fillRect(furniture.x + 5, furniture.y + 5, furniture.width - 10, furniture.height - 10);
            ctx.fillStyle = '#0d0d0d';
            ctx.fillRect(furniture.x + 7, furniture.y + 7, furniture.width - 14, furniture.height - 14);
            
        } else if (furniture.type === 'leftcounter') {
            ctx.fillStyle = '#4a3520';
            ctx.fillRect(furniture.x + 2, furniture.y + 2, furniture.width, furniture.height);
            ctx.fillStyle = furniture.color;
            ctx.fillRect(furniture.x, furniture.y, furniture.width, furniture.height);
            ctx.fillStyle = '#6b4f3a';
            ctx.fillRect(furniture.x + 3, furniture.y + 3, furniture.width - 6, furniture.height - 6);
            ctx.fillStyle = '#7a5f4a';
            ctx.fillRect(furniture.x + 5, furniture.y + 5, furniture.width - 10, furniture.height - 10);
            
        } else if (furniture.type === 'topcounter') {
            ctx.fillStyle = '#4a3520';
            ctx.fillRect(furniture.x + 2, furniture.y + 2, furniture.width, furniture.height);
            ctx.fillStyle = furniture.color;
            ctx.fillRect(furniture.x, furniture.y, furniture.width, furniture.height);
            ctx.fillStyle = '#6b4f3a';
            ctx.fillRect(furniture.x + 3, furniture.y + 3, furniture.width - 6, furniture.height - 6);
            ctx.fillStyle = '#7a5f4a';
            ctx.fillRect(furniture.x + 5, furniture.y + 5, furniture.width - 10, furniture.height - 10);
            
        } else if (furniture.type === 'island') {
            const drawRoundedRect = (x, y, w, h, r) => {
                ctx.beginPath();
                ctx.moveTo(x + r, y);
                ctx.lineTo(x + w - r, y);
                ctx.arcTo(x + w, y, x + w, y + r, r);
                ctx.lineTo(x + w, y + h - r);
                ctx.arcTo(x + w, y + h, x + w - r, y + h, r);
                ctx.lineTo(x + r, y + h);
                ctx.arcTo(x, y + h, x, y + h - r, r);
                ctx.lineTo(x, y + r);
                ctx.arcTo(x, y, x + r, y, r);
                ctx.closePath();
                ctx.fill();
            };
            ctx.fillStyle = '#4a3520';
            drawRoundedRect(furniture.x + 2, furniture.y + 2, furniture.width, furniture.height, 10);
            ctx.fillStyle = furniture.color;
            drawRoundedRect(furniture.x, furniture.y, furniture.width, furniture.height, 10);
            ctx.fillStyle = '#6b4f3a';
            drawRoundedRect(furniture.x + 3, furniture.y + 3, furniture.width - 6, furniture.height - 6, 8);
            ctx.fillStyle = '#7a5f4a';
            drawRoundedRect(furniture.x + 5, furniture.y + 5, furniture.width - 10, furniture.height - 10, 6);
            
        } else if (furniture.type === 'stool') {
            ctx.fillStyle = '#5a4a35';
            ctx.beginPath();
            ctx.arc(furniture.x + furniture.width/2 + 2, furniture.y + furniture.height/2 + 2, furniture.width/2, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = furniture.color;
            ctx.beginPath();
            ctx.arc(furniture.x + furniture.width/2, furniture.y + furniture.height/2, furniture.width/2, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#6b5a45';
            ctx.beginPath();
            ctx.arc(furniture.x + furniture.width/2, furniture.y + furniture.height/2, furniture.width/2 - 4, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#7a6a50';
            ctx.beginPath();
            ctx.arc(furniture.x + furniture.width/2, furniture.y + furniture.height/2, furniture.width/2 - 8, 0, Math.PI * 2);
            ctx.fill();
            
        } else if (furniture.type === 'fridge') {
            ctx.fillStyle = '#a0a0a0';
            ctx.fillRect(furniture.x + 2, furniture.y + 2, furniture.width, furniture.height);
            ctx.fillStyle = furniture.color;
            ctx.fillRect(furniture.x, furniture.y, furniture.width, furniture.height);
            ctx.fillStyle = '#d0d0d0';
            ctx.fillRect(furniture.x + 2, furniture.y + 2, furniture.width - 4, furniture.height - 4);
            ctx.fillStyle = '#a0a0a0';
            ctx.fillRect(furniture.x + 4, furniture.y + furniture.height/2 - 1, furniture.width - 8, 2);
            ctx.fillStyle = '#808080';
            ctx.fillRect(furniture.x + furniture.width - 8, furniture.y + 10, 3, 8);
            ctx.fillRect(furniture.x + furniture.width - 8, furniture.y + furniture.height/2 + 5, 3, 8);
            
        } else if (furniture.type === 'stove') {
            ctx.fillStyle = '#5a5a5a';
            ctx.fillRect(furniture.x + 2, furniture.y + 2, furniture.width, furniture.height);
            ctx.fillStyle = furniture.color;
            ctx.fillRect(furniture.x, furniture.y, furniture.width, furniture.height);
            ctx.fillStyle = '#4a4a4a';
            ctx.fillRect(furniture.x + 2, furniture.y + 2, furniture.width - 4, furniture.height - 4);
            ctx.fillStyle = '#2a2a2a';
            ctx.beginPath();
            ctx.arc(furniture.x + 12, furniture.y + 12, 6, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(furniture.x + furniture.width - 12, furniture.y + 12, 6, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(furniture.x + 12, furniture.y + furniture.height - 12, 6, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(furniture.x + furniture.width - 12, furniture.y + furniture.height - 12, 6, 0, Math.PI * 2);
            ctx.fill();
            
        } else if (furniture.type === 'sink') {
            ctx.fillStyle = '#b0b0b0';
            ctx.fillRect(furniture.x + 2, furniture.y + 2, furniture.width, furniture.height);
            ctx.fillStyle = furniture.color;
            ctx.fillRect(furniture.x, furniture.y, furniture.width, furniture.height);
            ctx.fillStyle = '#c0c0c0';
            ctx.fillRect(furniture.x + 2, furniture.y + 2, furniture.width - 4, furniture.height - 4);
            ctx.fillStyle = '#a0a0a0';
            ctx.fillRect(furniture.x + 8, furniture.y + 8, furniture.width - 16, furniture.height - 16);
            ctx.fillStyle = '#808080';
            ctx.fillRect(furniture.x + 10, furniture.y + 10, furniture.width - 20, furniture.height - 20);
            ctx.fillStyle = '#c0c0c0';
            ctx.fillRect(furniture.x + 2, furniture.y + furniture.height/2 - 3, 8, 6);
            
        } else if (furniture.type === 'noodles') {
            ctx.fillStyle = '#d3d3d3';
            ctx.beginPath();
            ctx.ellipse(furniture.x + furniture.width/2, furniture.y + furniture.height/2, furniture.width/2, furniture.height/2, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#fff8dc';
            ctx.beginPath();
            ctx.ellipse(furniture.x + furniture.width/2, furniture.y + furniture.height/2, furniture.width/2 - 3, furniture.height/2 - 3, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#f4a460';
            ctx.lineWidth = 2;
            for (let i = 0; i < 5; i++) {
                ctx.beginPath();
                ctx.moveTo(furniture.x + 10 + i * 8, furniture.y + furniture.height/2 - 5);
                ctx.bezierCurveTo(
                    furniture.x + 12 + i * 8, furniture.y + furniture.height/2 - 8,
                    furniture.x + 14 + i * 8, furniture.y + furniture.height/2 + 2,
                    furniture.x + 16 + i * 8, furniture.y + furniture.height/2 - 3
                );
                ctx.stroke();
            }
            
        } else if (furniture.type === 'rice') {
            ctx.fillStyle = '#d3d3d3';
            ctx.beginPath();
            ctx.ellipse(furniture.x + furniture.width/2, furniture.y + furniture.height/2, furniture.width/2, furniture.height/2, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#fffaf0';
            ctx.beginPath();
            ctx.ellipse(furniture.x + furniture.width/2, furniture.y + furniture.height/2, furniture.width/2 - 3, furniture.height/2 - 3, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#f5f5f5';
            for (let i = 0; i < 15; i++) {
                const rx = furniture.x + furniture.width/2 - 10 + Math.random() * 20;
                const ry = furniture.y + furniture.height/2 - 8 + Math.random() * 16;
                ctx.fillRect(rx, ry, 2, 3);
            }
            
        } else if (furniture.type === 'vegetables') {
            ctx.fillStyle = '#8b7355';
            ctx.fillRect(furniture.x, furniture.y + furniture.height - 8, furniture.width, 8);
            ctx.fillStyle = '#a0826d';
            ctx.fillRect(furniture.x + 2, furniture.y + furniture.height - 6, furniture.width - 4, 4);
            ctx.fillStyle = '#ff6347';
            ctx.beginPath();
            ctx.arc(furniture.x + 10, furniture.y + 10, 6, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#ff4500';
            ctx.beginPath();
            ctx.arc(furniture.x + 10, furniture.y + 10, 4, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#ff8c00';
            ctx.beginPath();
            ctx.moveTo(furniture.x + 25, furniture.y + 20);
            ctx.lineTo(furniture.x + 30, furniture.y + 8);
            ctx.lineTo(furniture.x + 35, furniture.y + 20);
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = '#ffa500';
            ctx.beginPath();
            ctx.moveTo(furniture.x + 27, furniture.y + 18);
            ctx.lineTo(furniture.x + 30, furniture.y + 12);
            ctx.lineTo(furniture.x + 33, furniture.y + 18);
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = '#32cd32';
            ctx.fillRect(furniture.x + 15, furniture.y + 5, 3, 8);
            ctx.fillRect(furniture.x + 13, furniture.y + 8, 7, 3);
            ctx.fillStyle = '#228b22';
            ctx.fillRect(furniture.x + 15, furniture.y + 6, 2, 6);
            
        } else if (furniture.type === 'pho') {
            ctx.fillStyle = '#4a4a4a';
            ctx.beginPath();
            ctx.ellipse(furniture.x + furniture.width/2, furniture.y + furniture.height/2 + 5, furniture.width/2 + 2, furniture.height/2, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#6a6a6a';
            ctx.beginPath();
            ctx.ellipse(furniture.x + furniture.width/2, furniture.y + furniture.height/2, furniture.width/2, furniture.height/2 - 3, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#f5deb3';
            ctx.beginPath();
            ctx.ellipse(furniture.x + furniture.width/2, furniture.y + furniture.height/2, furniture.width/2 - 3, furniture.height/2 - 6, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#daa520';
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.moveTo(furniture.x + 10, furniture.y + furniture.height/2 + 2);
            ctx.bezierCurveTo(
                furniture.x + 14, furniture.y + furniture.height/2 - 5,
                furniture.x + 20, furniture.y + furniture.height/2 - 6,
                furniture.x + 24, furniture.y + furniture.height/2 - 1
            );
            ctx.bezierCurveTo(
                furniture.x + 28, furniture.y + furniture.height/2 + 4,
                furniture.x + 32, furniture.y + furniture.height/2 + 3,
                furniture.x + 36, furniture.y + furniture.height/2 - 2
            );
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(furniture.x + 8, furniture.y + furniture.height/2 - 4);
            ctx.bezierCurveTo(
                furniture.x + 12, furniture.y + furniture.height/2 + 3,
                furniture.x + 18, furniture.y + furniture.height/2 + 4,
                furniture.x + 22, furniture.y + furniture.height/2 - 3
            );
            ctx.bezierCurveTo(
                furniture.x + 26, furniture.y + furniture.height/2 - 8,
                furniture.x + 30, furniture.y + furniture.height/2 - 7,
                furniture.x + 34, furniture.y + furniture.height/2 + 1
            );
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(furniture.x + 12, furniture.y + furniture.height/2);
            ctx.bezierCurveTo(
                furniture.x + 16, furniture.y + furniture.height/2 - 7,
                furniture.x + 22, furniture.y + furniture.height/2 - 8,
                furniture.x + 26, furniture.y + furniture.height/2 - 2
            );
            ctx.bezierCurveTo(
                furniture.x + 30, furniture.y + furniture.height/2 + 5,
                furniture.x + 34, furniture.y + furniture.height/2 + 4,
                furniture.x + 38, furniture.y + furniture.height/2 - 1
            );
            ctx.stroke();
            ctx.fillStyle = '#228b22';
            ctx.beginPath();
            ctx.arc(furniture.x + 15, furniture.y + 12, 2, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(furniture.x + 28, furniture.y + 10, 2, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(furniture.x + 22, furniture.y + 14, 1.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(furniture.x + 32, furniture.y + 16, 1.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#daa520';
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.moveTo(furniture.x + 14, furniture.y + furniture.height/2 + 6);
            ctx.bezierCurveTo(
                furniture.x + 10, furniture.y + furniture.height/2 + 8,
                furniture.x + 8, furniture.y + furniture.height/2 + 10,
                furniture.x + 6, furniture.y + furniture.height/2 + 12
            );
            ctx.bezierCurveTo(
                furniture.x + 4, furniture.y + furniture.height/2 + 14,
                furniture.x + 3, furniture.y + furniture.height/2 + 16,
                furniture.x + 4, furniture.y + furniture.height/2 + 18
            );
            ctx.stroke();
            
        } else if (furniture.type === 'stew') {
            ctx.fillStyle = '#4a4a4a';
            ctx.beginPath();
            ctx.ellipse(furniture.x + furniture.width/2, furniture.y + furniture.height/2 + 5, furniture.width/2 + 2, furniture.height/2, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#6a6a6a';
            ctx.beginPath();
            ctx.ellipse(furniture.x + furniture.width/2, furniture.y + furniture.height/2, furniture.width/2, furniture.height/2 - 3, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#8b4513';
            ctx.beginPath();
            ctx.ellipse(furniture.x + furniture.width/2, furniture.y + furniture.height/2, furniture.width/2 - 3, furniture.height/2 - 6, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#654321';
            ctx.beginPath();
            ctx.arc(furniture.x + 15, furniture.y + 15, 3.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(furniture.x + 28, furniture.y + 18, 3, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(furniture.x + 20, furniture.y + 22, 2.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#ff6347';
            ctx.beginPath();
            ctx.arc(furniture.x + 17, furniture.y + 12, 2, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(furniture.x + 32, furniture.y + 20, 1.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#ffa500';
            ctx.beginPath();
            ctx.arc(furniture.x + 24, furniture.y + 16, 1.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#228b22';
            ctx.beginPath();
            ctx.arc(furniture.x + 30, furniture.y + 14, 1.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(furniture.x + 12, furniture.y + 20, 1, 0, Math.PI * 2);
            ctx.fill();
            
        } else if (furniture.type === 'pancakes') {
            ctx.fillStyle = '#d3d3d3';
            ctx.beginPath();
            ctx.ellipse(furniture.x + furniture.width/2, furniture.y + furniture.height/2 + 2, furniture.width/2 + 1, furniture.height/2 - 2, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#e8e8e8';
            ctx.beginPath();
            ctx.ellipse(furniture.x + furniture.width/2, furniture.y + furniture.height/2, furniture.width/2, furniture.height/2 - 3, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#f4a460';
            ctx.beginPath();
            ctx.ellipse(furniture.x + furniture.width/2, furniture.y + furniture.height/2 + 3, furniture.width/2 - 5, furniture.height/2 - 8, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#daa520';
            ctx.beginPath();
            ctx.ellipse(furniture.x + furniture.width/2, furniture.y + furniture.height/2, furniture.width/2 - 6, furniture.height/2 - 10, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#c9a961';
            ctx.beginPath();
            ctx.ellipse(furniture.x + furniture.width/2, furniture.y + furniture.height/2 - 3, furniture.width/2 - 7, furniture.height/2 - 12, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#1e90ff';
            ctx.beginPath();
            ctx.arc(furniture.x + 18, furniture.y + 10, 3, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(furniture.x + 26, furniture.y + 8, 3, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(furniture.x + 30, furniture.y + 12, 2.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(furniture.x + 22, furniture.y + 14, 2.5, 0, Math.PI * 2);
            ctx.fill();
            
        } else if (furniture.type === 'cupboard') {
            const radius = 5;
            ctx.fillStyle = '#654321';
            ctx.beginPath();
            ctx.moveTo(furniture.x + radius, furniture.y);
            ctx.lineTo(furniture.x + furniture.width - radius, furniture.y);
            ctx.arcTo(furniture.x + furniture.width, furniture.y, furniture.x + furniture.width, furniture.y + radius, radius);
            ctx.lineTo(furniture.x + furniture.width, furniture.y + furniture.height - radius);
            ctx.arcTo(furniture.x + furniture.width, furniture.y + furniture.height, furniture.x + furniture.width - radius, furniture.y + furniture.height, radius);
            ctx.lineTo(furniture.x + radius, furniture.y + furniture.height);
            ctx.arcTo(furniture.x, furniture.y + furniture.height, furniture.x, furniture.y + furniture.height - radius, radius);
            ctx.lineTo(furniture.x, furniture.y + radius);
            ctx.arcTo(furniture.x, furniture.y, furniture.x + radius, furniture.y, radius);
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = '#4a3319';
            ctx.lineWidth = 2;
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(furniture.x, furniture.y + furniture.height/2);
            ctx.lineTo(furniture.x + furniture.width, furniture.y + furniture.height/2);
            ctx.stroke();
            ctx.fillStyle = '#8b6914';
            ctx.fillRect(furniture.x + furniture.width/2 - 3, furniture.y + furniture.height/4 - 3, 6, 6);
            ctx.fillRect(furniture.x + furniture.width/2 - 3, furniture.y + 3*furniture.height/4 - 3, 6, 6);
            
        } else if (furniture.type === 'teapot') {
            ctx.font = '32px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('🫖', furniture.x + furniture.width/2, furniture.y + furniture.height/2);
            
        } else if (furniture.type === 'coffeecup') {
            ctx.font = '28px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('☕', furniture.x + furniture.width/2, furniture.y + furniture.height/2);
            
        } else if (furniture.type === 'pottedplant') {
            ctx.font = '55px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('🪴', furniture.x + furniture.width/2, furniture.y + furniture.height/2);
            
        } else if (furniture.type === 'eiffeltower') {
            ctx.font = '150px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'bottom';
            ctx.fillStyle = '#FFD700';
            ctx.fillText('🗼', furniture.x + furniture.width/2, furniture.y + furniture.height);
            
        } else if (furniture.type === 'heartemoji') {
            ctx.font = '50px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('❤️', furniture.x + furniture.width/2, furniture.y + furniture.height/2);
            
        } else if (furniture.type === 'frenchflag') {
            ctx.font = '35px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('🥐', furniture.x + furniture.width/2, furniture.y + furniture.height/2);
            
        } else if (furniture.type === 'mountain') {
            ctx.font = '90px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('🏔️', furniture.x + furniture.width/2, furniture.y + furniture.height/2);
            
        } else if (furniture.type === 'snowflake') {
            ctx.font = '30px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('❄️', furniture.x + furniture.width/2, furniture.y + furniture.height/2);
            
        } else if (furniture.type === 'mapleleaf') {
            ctx.font = '35px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('🍁', furniture.x + furniture.width/2, furniture.y + furniture.height/2);
            
        } else if (furniture.type === 'evergreen') {
            ctx.font = '55px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('🌲', furniture.x + furniture.width/2, furniture.y + furniture.height/2);
            
        } else if (furniture.type === 'castle') {
            ctx.font = '100px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('🏰', furniture.x + furniture.width/2, furniture.y + furniture.height/2);
            
        } else if (furniture.type === 'chocolate') {
            ctx.font = '35px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('🍫', furniture.x + furniture.width/2, furniture.y + furniture.height/2);
            
        } else if (furniture.type === 'fries') {
            ctx.font = '35px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('🍟', furniture.x + furniture.width/2, furniture.y + furniture.height/2);
            
        } else if (furniture.type === 'swan') {
            ctx.font = '35px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('🦢', furniture.x + furniture.width/2, furniture.y + furniture.height/2);
            
        } else if (furniture.type === 'boat') {
            ctx.font = '100px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('🚤', furniture.x + furniture.width/2, furniture.y + furniture.height/2);
            
        } else if (furniture.type === 'tulip') {
            ctx.font = '35px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('🌷', furniture.x + furniture.width/2, furniture.y + furniture.height/2);
            
        } else if (furniture.type === 'bicycle') {
            ctx.font = '50px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('🚲', furniture.x + furniture.width/2, furniture.y + furniture.height/2);
            
        } else if (furniture.type === 'beermugs') {
            ctx.font = '90px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('🍻', furniture.x + furniture.width/2, furniture.y + furniture.height/2);
            
        } else if (furniture.type === 'partypopper') {
            ctx.font = '45px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('🎉', furniture.x + furniture.width/2, furniture.y + furniture.height/2);
            
        } else if (furniture.type === 'rainbow') {
            ctx.font = '45px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('🌈', furniture.x + furniture.width/2, furniture.y + furniture.height/2);
            
        } else if (furniture.type === 'bench') {
            // Bench legs (metal/dark)
            ctx.fillStyle = '#3a3a3a';
            ctx.fillRect(furniture.x + 8, furniture.y + 15, 8, furniture.height - 15);
            ctx.fillRect(furniture.x + furniture.width - 16, furniture.y + 15, 8, furniture.height - 15);
            
            // Bench seat slats
            ctx.fillStyle = '#8b6914';
            const seatY = furniture.y + furniture.height - 20;
            for (let i = 0; i < 3; i++) {
                ctx.fillRect(furniture.x + 5, seatY + i * 7, furniture.width - 10, 5);
            }
            
            // Bench backrest slats
            const backY = furniture.y + 5;
            for (let i = 0; i < 3; i++) {
                ctx.fillRect(furniture.x + 5, backY + i * 7, furniture.width - 10, 5);
            }
            
            // Armrests
            ctx.fillStyle = '#654321';
            ctx.fillRect(furniture.x + 5, furniture.y + 20, 8, 15);
            ctx.fillRect(furniture.x + furniture.width - 13, furniture.y + 20, 8, 15);
            
        } else if (furniture.type === 'plaque') {
            // Fuschia plaque background
            ctx.fillStyle = '#ff69b4';
            const radius = 3;
            ctx.beginPath();
            ctx.moveTo(furniture.x + radius, furniture.y);
            ctx.lineTo(furniture.x + furniture.width - radius, furniture.y);
            ctx.arcTo(furniture.x + furniture.width, furniture.y, furniture.x + furniture.width, furniture.y + radius, radius);
            ctx.lineTo(furniture.x + furniture.width, furniture.y + furniture.height - radius);
            ctx.arcTo(furniture.x + furniture.width, furniture.y + furniture.height, furniture.x + furniture.width - radius, furniture.y + furniture.height, radius);
            ctx.lineTo(furniture.x + radius, furniture.y + furniture.height);
            ctx.arcTo(furniture.x, furniture.y + furniture.height, furniture.x, furniture.y + furniture.height - radius, radius);
            ctx.lineTo(furniture.x, furniture.y + radius);
            ctx.arcTo(furniture.x, furniture.y, furniture.x + radius, furniture.y, radius);
            ctx.closePath();
            ctx.fill();
            
            // Darker fuschia border
            ctx.strokeStyle = '#c71585';
            ctx.lineWidth = 1.5;
            ctx.stroke();
            
            // Text on plaque
            ctx.fillStyle = '#ffffff';
            ctx.font = 'bold 10px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            const destName = destinationData[furniture.destination]?.name || furniture.destination;
            ctx.fillText(destName.toUpperCase(), furniture.x + furniture.width/2, furniture.y + furniture.height/2);
            
        } else {
            ctx.fillStyle = furniture.color;
            ctx.fillRect(furniture.x, furniture.y, furniture.width, furniture.height);
            
            ctx.strokeStyle = '#000';
            ctx.lineWidth = 2;
            ctx.strokeRect(furniture.x, furniture.y, furniture.width, furniture.height);
        }
    });
    
    ctx.fillStyle = '#34495e';
    room.walls.forEach(wall => {
        ctx.fillRect(wall.x, wall.y, wall.width, wall.height);
    });
    
    ctx.fillStyle = '#7f8c8d';
    room.doors.forEach(door => {
        ctx.fillRect(door.x, door.y, door.width, door.height);
    });
    
    // Room name on the wall (top border)
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 14px Arial';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(room.name, 30, 5);
}

function checkCollision(newX, newY) {
    const room = rooms[currentRoom];
    
    const playerRect = {
        x: newX,
        y: newY,
        width: player.width,
        height: player.height
    };
    
    for (let wall of room.walls) {
        if (rectanglesOverlap(playerRect, wall)) {
            let isDoor = false;
            for (let door of room.doors) {
                if (rectanglesOverlap(playerRect, door)) {
                    isDoor = true;
                    break;
                }
            }
            if (!isDoor) {
                return true;
            }
        }
    }
    
    for (let furniture of room.furniture) {
        if (rectanglesOverlap(playerRect, furniture)) {
            if (furniture.type === 'heart' || furniture.walkable) {
                continue;
            }
            return true;
        }
    }
    
    return false;
}

function checkDoorTransition() {
    const room = rooms[currentRoom];
    
    const playerRect = {
        x: player.x,
        y: player.y,
        width: player.width,
        height: player.height
    };
    
    for (let door of room.doors) {
        if (rectanglesOverlap(playerRect, door)) {
            currentRoom = door.toRoom;
            player.x = door.toX;
            player.y = door.toY;
            return;
        }
    }
}

function rectanglesOverlap(rect1, rect2) {
    return rect1.x < rect2.x + rect2.width &&
           rect1.x + rect1.width > rect2.x &&
           rect1.y < rect2.y + rect2.height &&
           rect1.y + rect1.height > rect2.y;
}

function updatePlayer() {
    let newX = player.x;
    let newY = player.y;
    player.moving = false;
    
    if (keys.ArrowUp) {
        newY -= player.speed;
        player.direction = 'up';
        player.moving = true;
    }
    if (keys.ArrowDown) {
        newY += player.speed;
        player.direction = 'down';
        player.moving = true;
    }
    if (keys.ArrowLeft) {
        newX -= player.speed;
        player.direction = 'left';
        player.moving = true;
    }
    if (keys.ArrowRight) {
        newX += player.speed;
        player.direction = 'right';
        player.moving = true;
    }
    
    if (!checkCollision(newX, newY)) {
        player.x = newX;
        player.y = newY;
    }
    
    checkDoorTransition();
    
    if (player.moving) {
        player.animationCounter++;
        if (player.animationCounter > 8) {
            player.animationFrame = (player.animationFrame + 1) % 2;
            player.animationCounter = 0;
        }
    }
}

function gameLoop() {
    const room = rooms[currentRoom];
    if (canvas.width !== room.width || canvas.height !== room.height) {
        canvas.width = room.width;
        canvas.height = room.height;
    }
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    drawRoom();
    drawPlayer();
    updatePlayer();
    
    requestAnimationFrame(gameLoop);
}

document.addEventListener('keydown', (e) => {
    if (e.key in keys) {
        e.preventDefault();
        keys[e.key] = true;
    }
});

document.addEventListener('keyup', (e) => {
    if (e.key in keys) {
        e.preventDefault();
        keys[e.key] = false;
    }
});

// Get HTML postcard elements
const postcardElement = document.getElementById('postcard');
const postcardTitle = document.getElementById('postcardTitle');
const postcardPhoto = document.getElementById('postcardPhoto');
const postcardText = document.getElementById('postcardText');
const closeButton = document.getElementById('closeButton');

// Close button click handler
closeButton.addEventListener('click', () => {
    activePostcard = null;
    postcardElement.classList.remove('active');
});

// Mousemove handler to change cursor when hovering over plaques, mailbox, or monitor
canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    let isOverClickable = false;
    const room = rooms[currentRoom];
    
    // Check for plaques in living room
    if (currentRoom === 'livingRoom') {
        for (let furniture of room.furniture) {
            if (furniture.type === 'plaque') {
                if (mouseX >= furniture.x && mouseX <= furniture.x + furniture.width &&
                    mouseY >= furniture.y && mouseY <= furniture.y + furniture.height) {
                    isOverClickable = true;
                    break;
                }
            }
        }
    }
    
    // Check for mailbox in outdoor room
    if (currentRoom === 'outdoor' && !isOverClickable) {
        for (let furniture of room.furniture) {
            if (furniture.type === 'mailbox' && furniture.clickable) {
                if (mouseX >= furniture.x && mouseX <= furniture.x + furniture.width &&
                    mouseY >= furniture.y && mouseY <= furniture.y + furniture.height) {
                    isOverClickable = true;
                    break;
                }
            }
        }
    }
    
    // Check for clickable monitor in office room
    if (currentRoom === 'office' && !isOverClickable) {
        for (let furniture of room.furniture) {
            if (furniture.type === 'monitor' && furniture.clickable) {
                if (mouseX >= furniture.x && mouseX <= furniture.x + furniture.width &&
                    mouseY >= furniture.y && mouseY <= furniture.y + furniture.height) {
                    isOverClickable = true;
                    break;
                }
            }
        }
    }
    
    // Check for clickable girl character in bedroom
    if (currentRoom === 'bedroom' && !isOverClickable) {
        for (let furniture of room.furniture) {
            if (furniture.type === 'girl' && furniture.clickable) {
                if (mouseX >= furniture.x && mouseX <= furniture.x + furniture.width &&
                    mouseY >= furniture.y && mouseY <= furniture.y + furniture.height) {
                    isOverClickable = true;
                    break;
                }
            }
        }
    }
    
    if (isOverClickable) {
        canvas.classList.add('clickable');
    } else {
        canvas.classList.remove('clickable');
    }
});

// Canvas click handler for plaques, mailbox, and monitor
canvas.addEventListener('click', (e) => {
    const rect = canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;
    const room = rooms[currentRoom];
    
    // Check if clicking on a plaque in living room
    if (currentRoom === 'livingRoom') {
        for (let furniture of room.furniture) {
            if (furniture.type === 'plaque') {
                if (clickX >= furniture.x && clickX <= furniture.x + furniture.width &&
                    clickY >= furniture.y && clickY <= furniture.y + furniture.height) {
                    activePostcard = furniture.destination;
                    showPostcard(furniture.destination);
                    return;
                }
            }
        }
    }
    
    // Check if clicking on mailbox in outdoor room
    if (currentRoom === 'outdoor') {
        for (let furniture of room.furniture) {
            if (furniture.type === 'mailbox' && furniture.clickable) {
                if (clickX >= furniture.x && clickX <= furniture.x + furniture.width &&
                    clickY >= furniture.y && clickY <= furniture.y + furniture.height) {
                    activePostcard = furniture.destination;
                    showPostcard(furniture.destination);
                    return;
                }
            }
        }
    }
    
    // Check if clicking on monitor in office room
    if (currentRoom === 'office') {
        for (let furniture of room.furniture) {
            if (furniture.type === 'monitor' && furniture.clickable) {
                if (clickX >= furniture.x && clickX <= furniture.x + furniture.width &&
                    clickY >= furniture.y && clickY <= furniture.y + furniture.height) {
                    activePostcard = furniture.destination;
                    showPostcard(furniture.destination);
                    return;
                }
            }
        }
    }
    
    // Check if clicking on girl character in bedroom
    if (currentRoom === 'bedroom') {
        for (let furniture of room.furniture) {
            if (furniture.type === 'girl' && furniture.clickable) {
                if (clickX >= furniture.x && clickX <= furniture.x + furniture.width &&
                    clickY >= furniture.y && clickY <= furniture.y + furniture.height) {
                    activePostcard = furniture.destination;
                    showPostcard(furniture.destination);
                    return;
                }
            }
        }
    }
});

function showPostcard(destination) {
    const data = destinationData[destination];
    if (!data) return;
    
    postcardTitle.textContent = data.name;
    
    // Hide photo section if photo is null (for mailbox)
    if (data.photo === null) {
        postcardPhoto.classList.add('hidden');
    } else {
        postcardPhoto.classList.remove('hidden');
        postcardPhoto.src = data.photo;
        postcardPhoto.alt = `Photo from ${data.name}`;
        
        // Apply bottom-focus positioning only for Paris
        if (destination === 'paris') {
            postcardPhoto.classList.add('bottom-focus');
        } else {
            postcardPhoto.classList.remove('bottom-focus');
        }
    }
    
    postcardText.textContent = data.text || 'Memory text will go here...';
    
    postcardElement.classList.add('active');
}

// Show welcome message automatically when game loads
showPostcard('museum');

gameLoop();
