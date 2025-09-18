let timerInterval;
let timeLeft = 1500; // 默认 25 分钟
let totalTime = 1500; // 总时间
let isPaused = true;
let coins = 0;
let totalFocusTime = 0;
let petLevel = 1;
let petExp = 0;
let currentTask = "默认倒计时";
const pets = {
	'黑恶黑': 'images/pets.gif',
    '罗小汪': 'images/pets-2-shop.gif',
    '麻薯懒': 'images/pets-3-shop.gif',
    '喵喵喵': 'images/pets-4-shop.gif'
};
let ownedPets = JSON.parse(localStorage.getItem('ownedPets')) || [];//购买宠物
const randomChats =[
	"好困啊，Zzz~",
	"下辈子做只猫，然后去流浪。",
	"寻一处温暖的窝，然后定居他乡。",
	"可爱之猫，必有可爱之处~",
	"吸一口猫气~",
	"一日吸猫，终身想猫~",
	"今天好温暖啊，又睡了许久~",
	"主人您今天过的好吗~",
	"主人来一起愉快的做计划吧~",
	"猫用尾巴给它的每一个思想签上名字",
	"猫咪用琥珀色的眼睛看世界的温柔~",
	"我还想重回海河天津站~",
	"越努力，越幸运！",
	"主人没事多来看看我喵~",
	"粘在身边，抱住手手，牢牢锁住",
	"猫在黑暗中看你，用月亮的眼睛",
	"众生皆睡我独行~",
	"黑夜是猫不变的追寻~",
	"像猫咪那样睡，忘却碾转尘世的累。",
	"你是我宇宙限量版都快乐~",
	"猫不提供服务，它只提供它本身~",
	"猫的眼睛里是一片深不见底都湖泊",
	"希望可爱可以治愈你~",
	"小咪咪不知道它会掉毛，只是想蹭你",
	"下辈子我还要做一只猫",
	"猫与谎言最大的差别就是猫有九条命",
	"你被小猫盯上了！乖乖束手就擒！",
	"其实小猫很爱你，但小猫只会喵喵喵",
	"好好学习，天天向上！",
	"是谁来自山川湖海~",
	"千层山~万重浪~比不过县城一碗汤~",
	"我还年轻~我还年轻~",
	"幻想着自由的生活~",
	"我也想从重庆走延安~",
	"这就是我的生活~太阳在坠落~",
	"大雾重重~时代喧哗造物忙~",
	"该怎样回答~不眠的时间~",
]

const dailyQuotes = [
    "逆境是达到真理的一条通路。",
    "成功的诀窍在于永不改动既定的方针。",
    "常常是最终一把钥匙打开了门。",
    "一寸光阴一寸金，寸金难买寸光阴。",
    "生命不等于是呼吸，生命是活动。",
    "三军可夺帅也，匹夫不可夺志也。",
    "以言责人甚易，以义持己实难。",
    "不傲才以骄人，不以宠而作威。",
    "今朝勤学苦，明朝跃龙门。",
    "知不足者好学，耻下问者自满。",
    "今天拼搏努力，他日谁与争锋。",
    "万事开头难，每门科学都是如此。",
    "灾难是真理的第一程。",
    "灵感是从来不拜访懒汉的。",
    "读不在三更五鼓，功只怕一曝十寒。",
    "诚实是人生的命脉，是一切价值的根基。",
    "刀不快，石上磨。人不会，世上学。",
    "做对的事情比把事情做对重要。",
    "能忍耐的人才能达到他所希望达到的目的。",
    "不吃饭则饥，不读书则愚。",
    "不为失败找理由，要为成功找方法。",
    "天下无难事，惟坚忍二字，为成功之要诀。",
    "习惯若不是最好的仆人，便就是最差的主人。",
    "忍受和坚持是苦楚的，但它会逐给你优点。",
    "有罪是契合人道的，但长时刻坚持不改即是魔鬼。",
    "没有等出来的辉煌；只有走出来的美丽。",
    "愚昧从来没有给人带来幸福；幸福的根源在于知识。",
    "诚实的人必须对自己守信，他的最后靠山就是真诚。",
    "善于利用时间的人，永远找得到充裕的时间。",
    "教学必须从学者已的经验开始。"
];



document.addEventListener('DOMContentLoaded', () => {
    loadSavedData(); // 页加载时读取已保存的数据
    const container = document.querySelector('.container');
    drawTimerCircle();

    // 为商城按钮添加点击事件
    const shopButton = document.getElementById('shopButton');
    if (shopButton) {
        shopButton.addEventListener('click', openPetShop);
    }

    toggleLoginModal();
});

function saveData(key, value) {
    localStorage.setItem(key, JSON.stringify(value)); // 将数据保存为字符串格式
}

function loadData(key) {
    const savedData = localStorage.getItem(key);
    return savedData ? JSON.parse(savedData) : null; // 将数据解析回对象或数字
}


// 保存购买的宠物到 localStorage
function savePurchasedPets() {
    localStorage.setItem('purchasedPets', JSON.stringify(purchasedPets));
}

// 从 localStorage 读取已购买的宠物
function loadPurchasedPets() {
    const savedPets = localStorage.getItem('purchasedPets');
    if (savedPets) {
        purchasedPets = JSON.parse(savedPets);
        displayPurchasedPets();
    }
}

// 显示已购买的宠物
function displayPurchasedPets() {
    const petsList = document.getElementById('petsList');
    petsList.innerHTML = '';
    purchasedPets.forEach(pet => {
        const listItem = document.createElement('li');
        listItem.textContent = pet;
        petsList.appendChild(listItem);
    });
}
// 页面加载时从 localStorage 加载并显示用户头像
window.onload = function() {
    const savedAvatar = localStorage.getItem('userAvatar');
    const hasLoggedIn = localStorage.getItem('hasLoggedIn');
    const savedUsername = localStorage.getItem('username');
    const savedPetName = localStorage.getItem('currentPetName');
    const savedPetImage = localStorage.getItem('currentPetImage');
	
    if (hasLoggedIn === 'true') {
        // 如果用户已登录过，直接显示主页
        enterApp();
        document.getElementById('pomodoroSection').style.display = 'block';
    } else {
        // 如果用户未登录，显示登录模态框
        document.getElementById('loginModal').style.display = 'block';
    }

    if (savedUsername) {
        document.getElementById('username').textContent = `用户名: ${savedUsername}`;
    }

    if (savedPetName && savedPetImage) {
        updatePetDisplay(savedPetName, savedPetImage);
    } else {
        updatePetDisplay('黑恶黑', 'images/pets.gif');
    }

    if (savedAvatar) {
        document.getElementById('userAvatar').src = savedAvatar;
    }
}

function loadSavedData() {
    const savedCoins = loadData('coins');
    const savedFocusTime = loadData('totalFocusTime');
    const savedPetExp = loadData('petExp');
    const savedPetLevel = loadData('petLevel');
	const savedUsername = localStorage.getItem('username');
	const savedPetImage = localStorage.getItem('currentPetImage');
	const savedAvatar = localStorage.getItem('userAvatar');
	const hasLoggedIn = localStorage.getItem('hasLoggedIn');
	checkLevelUp();
	 if (savedAvatar) {
	     document.getElementById('userAvatar').src = savedAvatar;
	 }
	updateShop();
	renderTasks();
	loadPurchasedPets();
	
    if (savedCoins !== null) {
        coins = savedCoins;
        document.getElementById('coins').textContent = coins;
    }
    if (savedFocusTime !== null) {
        totalFocusTime = savedFocusTime;
        document.getElementById('totalFocusTime').textContent = totalFocusTime;
    }
    if (savedPetExp !== null) {
        petExp = savedPetExp;
        document.getElementById('petExp').textContent = petExp;
    }
    if (savedPetLevel !== null) {
        petLevel = savedPetLevel;
        document.getElementById('petLevel').textContent = petLevel;
    }
	if (savedUsername) {
	    document.getElementById('username').textContent = `用户名: ${savedUsername}`;
	}
	
}
function saveUsername() {
    const usernameInput = document.getElementById('usernameInput').value;
        if (usernameInput) {
            // 显示用户名
            document.getElementById('username').textContent = `用户名: ${usernameInput}`;
            
            // 将用户名保存到 localStorage
            localStorage.setItem('username', usernameInput);
            alert('用户名保存成功！');
        } else {
            alert('请输入用户名！');
     
    }
}

function startTimer() {
    if (isPaused) {
        isPaused = false;
        document.getElementById('taskName').textContent = currentTask;
		if (timerInterval) {
		    clearInterval(timerInterval); // 避免重复启动
		}
        timerInterval = setInterval(() => {
            if (timeLeft <= 0) {
				showNotification('计时结束', '您的番茄钟计时已完成！');
                clearInterval(timerInterval);
                playAlarm(); // 仅播放闹钟声音
				console.log('计时结束！');
                addCoins(5); // 基础金币数目
                addFocusTime(totalTime / 60); // 将专注时间累加
                addPetExp((totalTime / 60) * 10); // 每分钟增加10经验
                markTaskAsCompleted(currentTask); // 任务完成后划线
				checkLevelUp();
                resetTimer();
            } else {
                timeLeft--;
                drawTimerCircle();
                updateTimerDisplay(timeLeft); // 更新显示
            }
        }, 1000);
    }
}
// function startTimer() {
//     if (timerInterval) {
//         clearInterval(timerInterval); // 避免重复启动
//     }

//     timerInterval = setInterval(() => {
//         if (timeLeft <= 0) {
//             clearInterval(timerInterval);
//             playAlarm(); // 计时结束时播放闹钟
//             console.log('计时结束！');
//             resetTimer(); // 重置倒计时
//         } else {
//             timeLeft--;
//             updateTimerDisplay(timeLeft); // 更新倒计时显示
//         }
//     }, 1000);
// }

function markTaskAsCompleted(taskName) {
    // 获取任务列表并标记任务为已完成
    const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    const updatedTasks = tasks.map(task => {
        if (task.name === taskName) {
            task.completed = true; // 标记为已完成
        }
        return task;
    });
    localStorage.setItem('tasks', JSON.stringify(updatedTasks)); // 更新localStorage

    // 更新任务列表的划线样式
    const taskList = document.getElementById('taskList');
    const taskItems = taskList.getElementsByClassName('task');
    for (let taskItem of taskItems) {
        if (taskItem.textContent.includes(taskName)) {
            taskItem.style.textDecoration = 'line-through'; // 加划线
        }
    }
}

function pauseTimer() {
    isPaused = true;
    clearInterval(timerInterval);
}

function resetTimer() {
    isPaused = true;
    clearInterval(timerInterval);
    timeLeft = totalTime; // 重置为任务的总时间
    updateTimerDisplay(); // 更新显示
    drawTimerCircle();


}

function updateTimerDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    document.getElementById('timeDisplay').textContent = `${minutes}:${seconds < 10 ? '0' + seconds : seconds}`;
}
// // 更新倒计时的显示
// function updateTimerDisplay(timeLeft) {
//     const minutes = Math.floor(timeLeft / 60);
//     const seconds = timeLeft % 60;
//     document.getElementById('timerDisplay').textContent = `${minutes}:${seconds < 10 ? '0' + seconds : seconds}`;
// }
function drawTimerCircle() {
    const canvas = document.getElementById('timerCanvas');
    const ctx = canvas.getContext('2d');
    const elapsed = totalTime - timeLeft;
    const percentage = elapsed / totalTime;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 绘制背景圆
    ctx.beginPath();
    ctx.arc(100, 100, 90, 0, 2 * Math.PI);
    ctx.strokeStyle = '#e6e6e6';
    ctx.lineWidth = 10;
    ctx.stroke();

    // 创建渐变色
    const gradient = ctx.createLinearGradient(0, 0, 200, 200);
    gradient.addColorStop(0, '#ff9a9e');
    gradient.addColorStop(0.5, '#fad0c4');
    gradient.addColorStop(1, '#fad0c4');

    // 绘制进度圆
    ctx.beginPath();
    ctx.arc(100, 100, 90, -Math.PI / 2, (-Math.PI / 2) + (2 * Math.PI * percentage));
    ctx.strokeStyle = gradient;
    ctx.lineWidth = 12; // 增加线宽以增强视觉效果
    ctx.stroke();

    // 绘制内圈以增加锐化效果
    ctx.beginPath();
    ctx.arc(100, 100, 85, 0, 2 * Math.PI);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)'; // 使用半透明白色
    ctx.lineWidth = 2;
    ctx.stroke();

    // 绘制外圈以增加层次感
    ctx.beginPath();
    ctx.arc(100, 100, 95, 0, 2 * Math.PI);
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.1)'; // 使用浅色阴影
    ctx.lineWidth = 2;
    ctx.stroke();
}

function addTask() {
    const taskInput = document.getElementById('taskInput');
    const taskTimeInput = document.getElementById('taskTimeInput');
    const taskName = taskInput.value.trim();
    const taskTime = parseInt(taskTimeInput.value) * 60; // 转换为秒

    if (taskName && taskTime > 0) {
            const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
            tasks.push({ name: taskName, time: taskTime });
            localStorage.setItem('tasks', JSON.stringify(tasks)); // 保存到localStorage
    
            renderTasks(); // 重新渲染任务列表
            taskInput.value = '';
            taskTimeInput.value = '';
            toggleTaskModal(); // 添加任务后关闭小窗口
        } else {
            alert("请输入有效的任务名称和时长！");
        }
}

function startTask(taskTime, taskName) {
    timeLeft = taskTime; // 根据任务时间设置番茄钟倒计时
    totalTime = taskTime; // 设置总时间为任务时间
    currentTask = taskName;
    updateTimerDisplay();
    drawTimerCircle();
    startTimer(); // 开始倒计时
    showSection('pomodoroSection'); // 跳转到番茄钟界面
    // 标记任务为已完成并保存到localStorage
    }
 function markTaskAsCompleted(taskName) {
     const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
     const updatedTasks = tasks.map(task => {
         if (task.name === taskName) {
             task.completed = true; // 标记为已完成
         }
         return task;
     });
     localStorage.setItem('tasks', JSON.stringify(updatedTasks)); // 更新localStorage
 
     // 更新任务列表的划线样式
     const taskList = document.getElementById('taskList');
     const taskItems = taskList.getElementsByClassName('task');
     for (let taskItem of taskItems) {
         if (taskItem.textContent.includes(taskName)) {
             taskItem.style.textDecoration = 'line-through'; // 添加划线
         }
     }
 }

function removeTask(button) {
    const taskItem = button.closest('.task');
    const taskIndex = Array.from(taskItem.parentNode.children).indexOf(taskItem); // 获取任务索引
    
    if (taskItem) {
            taskItem.remove(); // 删除任务元素
            const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
            tasks.splice(taskIndex, 1); // 删除数组中的对应任务
            localStorage.setItem('tasks', JSON.stringify(tasks)); // 更新localStorage
    }
}
function renderTasks() {
    const taskList = document.getElementById('taskList');
    taskList.innerHTML = ''; // 清空任务列表
    const tasks = JSON.parse(localStorage.getItem('tasks')) || [];

    tasks.forEach((task) => {
        const taskItem = document.createElement('div');
        taskItem.className = 'task';
        taskItem.innerHTML = `
            <div class="task-info">
                <span>${task.name} - ${task.time / 60} 分钟</span>
            </div>
            <div class="task-buttons">
                <button onclick="startTask(${task.time}, '${task.name}')">
                    <img src="images/start-task-icon.png" alt="执行任务">
                </button>
                <button onclick="removeTask(this)">
                    <img src="images/remove-task-icon.png" alt="取消任务">
                </button>
            </div>
        `;
        if (task.completed) {
            taskItem.style.textDecoration = 'line-through'; // 如果任务已完成，应用划线样式
        }
        taskList.appendChild(taskItem);
    });
}
function addCoins(baseAmount) {
    // 计算根据宠物等级增加的金币数目
    const bonusMultiplier = 1 + (petLevel - 1) * 0.05; // 每升一级增加5%
    const totalCoins = baseAmount * bonusMultiplier;
    
    coins += totalCoins;
    document.getElementById('coins').textContent = coins.toFixed(2); // 显示小数点后两位
    saveData('coins', coins);  // 保存金币数量
}

function addFocusTime(minutes) {
    totalFocusTime += minutes;
    document.getElementById('totalFocusTime').textContent = totalFocusTime;
    saveData('totalFocusTime', totalFocusTime);  // 保存专注时间
}
function checkLevelUp() {
    while (petExp >= 100) {
        petExp -= 100; // 扣除升级所需的经验值
        level++; // 提升等级
        // 显示升级模态框
        showLevelUpModal();
		document.getElementById('petLevel').textContent = petLevel;
		saveData('petLevel', petLevel); // 保存宠物等级
		document.getElementById('petExp').textContent = petExp;
		saveData('petExp', petExp);  // 保存宠物经验
    }
}
// 显示升级成功的模态框，3 秒后自动消失
function showLevelUpModal() {
    const modal = document.getElementById('levelUpModal');
    modal.style.display = 'flex'; // 显示模态框

    // 3 秒后自动关闭模态框
    setTimeout(() => {
        modal.style.display = 'none';
    }, 3000); // 3000 毫秒等于 3 秒
}
function addPetExp(exp) {
	checkLevelUp();
    petExp += exp;
    if (petExp >= 100) {
        petLevel++;
        petExp -= 100;
		showLevelUpModal();
        document.getElementById('petLevel').textContent = petLevel;
        saveData('petLevel', petLevel); // 保存宠物等级
    }
    document.getElementById('petExp').textContent = petExp;
    saveData('petExp', petExp);  // 保存宠物经验
}

function upgradePet() {
    if (petLevel >= 30) {
        alert("宠物等级已经到上限");
        return;
    }
    if (coins >= 1) {
        coins -= 1;
        addPetExp(10);
        document.getElementById('coins').textContent = coins;
        saveData('coins', coins);  // 保存金币数量
    } else {
        alert("金币不足，无法升级");
    }
}

function changePet() {
    const ownedPets = JSON.parse(localStorage.getItem('ownedPets')) || [];
    // 确保默认宠物“黑恶黑”始终在列表中
    if (!ownedPets.includes('黑恶黑')) {
        ownedPets.unshift('黑恶黑');
    }

    const petOptions = ownedPets.map(pet => `<option value="${pet}">${pet}</option>`).join('');
    
    // 创建一个选择框来选择宠物
    const selectPetModal = document.createElement('div');
    selectPetModal.className = 'select-pet-modal';
    selectPetModal.innerHTML = `
        <div class="select-pet-content">
            <h2>选择宠物</h2>
            <select id="petSelect">
                ${petOptions}
            </select>
            <button onclick="confirmPetChange()">确认</button>
            <button onclick="closeSelectPetModal()">取消</button>
        </div>
    `;
    document.body.appendChild(selectPetModal);
}

function confirmPetChange() {
    const selectedPetName = document.getElementById('petSelect').value;
    const pets = {
        '罗小汪': 'images/pets-2-shop.gif',
        '麻薯懒': 'images/pets-3-shop.gif',
        '喵喵喵': 'images/pets-4-shop.gif',
        '黑恶黑': 'images/pets.gif' // 默认宠物
    };

    if (pets[selectedPetName]) {
        // 更新并存储选择的宠物
        localStorage.setItem('currentPetName', selectedPetName);
        localStorage.setItem('currentPetImage', pets[selectedPetName]);

        // 更新页面上的宠物显示
        updatePetDisplay(selectedPetName, pets[selectedPetName]);

        alert(`宠物已更换为 ${selectedPetName}！`);
    } else {
        alert("没有找到该宠物，请重新选择！");
    }

    closeSelectPetModal();
}

function closeSelectPetModal() {
    const selectPetModal = document.querySelector('.select-pet-modal');
    if (selectPetModal) {
        selectPetModal.remove();
    }
}

function updatePetDisplay(petName, petImage) {
    document.getElementById('petsnow').textContent = petName;
    document.getElementById('petImage').innerHTML = `<img src="${petImage}" alt="${petName}" width="235" height="235">`;
}


function updateDailyQuote() {
    const randomIndex = Math.floor(Math.random() * dailyQuotes.length);
    document.getElementById('quoteText').textContent = dailyQuotes[randomIndex];
}
function updateRandomChat() {
    const randomIndex = Math.floor(Math.random() * randomChats.length);
    document.getElementById('chatstext').textContent = randomChats[randomIndex];
}
function showSection(sectionId) {
    // 隐藏所有部分
    document.getElementById('pomodoroSection').style.display = 'none';
    document.getElementById('taskListSection').style.display = 'none';
    document.getElementById('petStatusSection').style.display = 'none';
    document.getElementById('userInfoSection').style.display = 'none';

    // 显选的部分
    document.getElementById(sectionId).style.display = 'block';

    // 更新每日一言
    if (sectionId === 'pomodoroSection') {
        updateDailyQuote();
    }
    if (sectionId === 'petStatusSection') {
        updateRandomChat();
    }
    // 移除所有按钮的活动状态
    const buttons = document.querySelectorAll('.bottom-nav button');
    buttons.forEach(button => button.classList.remove('active'));

    // 为当前按钮添加活动状态
    const activeButton = Array.from(buttons).find(button => button.innerText.includes(getButtonLabel(sectionId)));
    if (activeButton) {
        activeButton.classList.add('active');
    }
}

function getButtonLabel(sectionId) {
    switch (sectionId) {
        case 'pomodoroSection':
            return '番茄钟';
        case 'taskListSection':
            return '任务列表';
        case 'petStatusSection':
            return '宠物状态';
        case 'userInfoSection':
            return '用户息';
        default:
            return '';
    }
}

function playAlarm() {
    const alarmSound = document.getElementById('alarmSound');
    alarmSound.play();
    // 使用 plus.device 振动设备，提醒用户
    if (typeof plus !== 'undefined' && plus.device) {
        plus.device.vibrate(1000); // 振动1秒
    }	
}

function enterApp() {
    document.getElementById('startScreen').style.display = 'none';
    document.getElementById('appContainer').style.display = 'block';
    document.getElementById('bottomNav').style.display = 'flex';
    document.getElementById('settingsButton').style.display = 'block'; // 显示设置按钮

    // 确保登录模态框被关闭
    const loginModal = document.getElementById('loginModal');
    if (loginModal.style.display !== 'none') {
        toggleLoginModal(); // 关闭登录模态框
    }
}

function toggleSettings() {
    const settingsModal = document.getElementById('settingsModal');
    settingsModal.style.display = settingsModal.style.display === 'none' ? 'flex' : 'none';
}

function changeWallpaper(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            document.body.style.backgroundImage = `url(${e.target.result})`;
        };
        reader.readAsDataURL(file);
    }
}

// 修改用户头像
function changeAvatar() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = function(event) {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                const avatarDataUrl = e.target.result;
                // 将头像显示在页面上
                document.getElementById('userAvatar').src = avatarDataUrl;
                // 将头像保存到 localStorage
                localStorage.setItem('userAvatar', avatarDataUrl);
            };
            reader.readAsDataURL(file);
        }
    };
    input.click();
}






let currentImageIndex = 0;
const images = [
    'images/image1.jpg',
    'images/image2.jpg',
    'images/image3.jpg',
    'images/image4.jpg',
    'images/image5.jpg',
    'images/image6.jpg',
    'images/image7.jpg',
    'images/image8.jpg',
    'images/image9.jpg',
    'images/image10.jpg',
    'images/image11.jpg',
    'images/image12.jpg',
    'images/image13.jpg',
    'images/image14.jpg',
    'images/image15.jpg',
    'images/image16.jpg',
    'images/image17.jpg',
    'images/image18.jpg',
    'images/image19.jpg',
    'images/image20.jpg'
];

function rotateImages() {
    currentImageIndex = (currentImageIndex + 1) % images.length;
    document.getElementById('rotatingImage').src = images[currentImageIndex];
}

setInterval(rotateImages, 2000); // 每2秒切换一次图片

function openPetShop() {
    const petShopModal = document.getElementById('petShopModal');
    petShopModal.style.display = 'block';
    displayPetShopItems();
}

function closePetShop() {
    const petShopModal = document.getElementById('petShopModal');
    petShopModal.style.display = 'none';
}

function displayPetShopItems() {
    const petShopItems = document.getElementById('petShopItems');
    petShopItems.innerHTML = ''; // 清空之前的内容

    const pets = [
        { name: '宠物1', price: 10 },
        { name: '宠物2', price: 15 },
        { name: '宠物3', price: 20 },
        { name: '宠物4', price: 25 },
        { name: '宠物5', price: 30 },
        { name: '宠物6', price: 35 },
        { name: '宠物7', price: 40 },
        { name: '宠物8', price: 45 },
        { name: '宠物9', price: 50 },
        { name: '宠物10', price: 55 }
    ];

    pets.forEach(pet => {
        const petItem = document.createElement('div');
        petItem.className = 'pet-item';
        petItem.innerHTML = `
            <span>${pet.name} - ${pet.price} 金币</span>
            <button onclick="buyPet('${pet.name}', ${pet.price})">购买</button>
        `;
        petShopItems.appendChild(petItem);
    });
}

function buyPet(petName, petPrice) {
    if (coins >= petPrice) {
        coins -= petPrice;
        document.getElementById('coins').textContent = coins;
        saveData('coins', coins);  // 保存金币数量
        alert(`你购买了${petName}！`);
    } else {
        alert("金币不足，无法购买该宠物");
    }
}

function toggleShop() {
    const shopModal = document.getElementById('shopModal');
    shopModal.style.display = shopModal.style.display === 'none' || shopModal.style.display === '' ? 'flex' : 'none';
}

function purchaseItem(itemId) {
    alert('购买成功！');
}

function toggleTaskModal() {
    const taskModal = document.getElementById('taskModal');
    taskModal.style.display = taskModal.style.display === 'none' || taskModal.style.display === '' ? 'flex' : 'none';
}

function showBubble() {
    const bubble = document.getElementById('bubble');
    bubble.style.display = 'block';
    bubble.style.opacity = 1; // 确保每次显示时不透明
    setTimeout(() => {
        bubble.style.transition = 'opacity 1s';
        bubble.style.opacity = 0; // 开始渐变消失
        setTimeout(() => {
            bubble.style.display = 'none'; // 完全隐藏
            bubble.style.opacity = 1; // 重置透明度
        }, 1000);
    }, 2000);
}

// 每五秒自动显示气泡
setInterval(showBubble, 5000);

function toggleLoginModal() {
    const loginModal = document.getElementById('loginModal');
    loginModal.style.display = loginModal.style.display === 'none' || loginModal.style.display === '' ? 'flex' : 'none';
}

function login() {
    const username = document.getElementById('loginUsername').value;
    const password = document.getElementById('loginPassword').value;
    // 在这里添加登录逻辑，例如验证用户名密码
    if (username && password) {
        // 保存登录状态到 localStorage
        localStorage.setItem('hasLoggedIn', 'true');
        
        // 保存用户名 localStorage
        localStorage.setItem('username', username);

        // 隐登录模态框，显示主页
        document.getElementById('loginModal').style.display = 'none';
        document.getElementById('pomodoroSection').style.display = 'block';
        
        // 更新用户信息界面的用户名
        document.getElementById('username').textContent = `用户名: ${username}`;

        alert(`欢迎, ${username}!`);
        toggleLoginModal(); // 登录成功后关闭模态框
        enterApp(); // 自动进入应用程序
    } else {
        alert('请输入用户名和密码');
    }
}

// 购买宠物
function purchasePet(petName, petPrice) {
    const coins = parseFloat(localStorage.getItem('coins')) || 0;
    const ownedPets = JSON.parse(localStorage.getItem('ownedPets')) || []; // 获取已购买的宠物数组

    if (coins >= petPrice) {
        // 检查宠物是否已经被购买
        if (ownedPets.includes(petName)) {
            alert(`${petName} 已经被购买了！`);
            return;
        }

        // 扣除金币
        const newCoins = coins - petPrice;
        localStorage.setItem('coins', newCoins);

        // 更新页面上的金币显示
        document.getElementById('coins').textContent = newCoins.toFixed(2);

        // 将宠物添加到已购买列表并存储到localStorage
        ownedPets.push(petName);
        localStorage.setItem('ownedPets', JSON.stringify(ownedPets));

        // 显示购买成功的消息
        alert(`购买成功！你购买了 ${petName}！`);

        // 更新商店中的按钮状态
        updateShop();
    } else {
        alert('金币不足，无法购买该宠物！');
    }
}

// 更新商店的宠物状态
function updateShop() {
    const ownedPets = JSON.parse(localStorage.getItem('ownedPets')) || []; // 获取已购买的宠物列表
    // 更新每个宠物的购买状态
    if (ownedPets.includes('罗小汪')) {
        document.getElementById('purchasePet1').disabled = true;
        document.getElementById('purchasePet1').textContent = '已购买';
    }
    if (ownedPets.includes('麻薯懒')) {
        document.getElementById('purchasePet2').disabled = true;
        document.getElementById('purchasePet2').textContent = '已购买';
    }
    if (ownedPets.includes('喵喵喵')) {
        document.getElementById('purchasePet3').disabled = true;
        document.getElementById('purchasePet3').textContent = '已购买';
    }
}


document.addEventListener('DOMContentLoaded', function() {
    // 设置3秒延时后隐藏开屏画面并显示主界面
    setTimeout(function() {
        document.getElementById('splashScreen').style.display = 'none'; // 隐藏开屏画面

    }, 3000); // 3秒延时
});

document.addEventListener('plusready', function() {
    console.log('设备已准备好，plusready 事件触发');



    // 当应用切换到后台时
    document.addEventListener("pause", function() {
        console.log('应用切换到后台');
        startForegroundService(); // 启动前台服务，保持后台运行
    }, false);

    // 当应用切换回前台时
    document.addEventListener("resume", function() {
        console.log('应用切换回前台');
        stopForegroundService(); // 停止前台服务
    }, false);

}, false);

// 启动前台服务
function startForegroundService() {
    const options = {
        title: '宠物番茄钟',  // 通知栏标题
        content: '计时中...',  // 通知栏内容
        icon: 'images/app-icon.png', // 确保路径正确，替换为你的应用图标路径
        sound: 'none',  // 静音模式
        ongoing: true  // 持续通知，用户不可移除
    };

    // 启动前台服务
    if (typeof plus !== 'undefined' && plus.runtime) {
        plus.runtime.startService(options, function() {
            console.log('前台服务启动成功');
        }, function(error) {
            console.log('前台服务启动失败', error);
        });
    } else {
        console.log('plus.runtime 不可用，请确保在真机上运行');
    }
}

// 停止前台服务
function stopForegroundService() {
    if (typeof plus !== 'undefined' && plus.runtime) {
        plus.runtime.stopService(function() {
            console.log('前台服务已停止');
        }, function(error) {
            console.log('前台服务停止失败', error);
        });
    }
}
// 页面卸载时停止前台服务
window.onbeforeunload = function() {
    stopForegroundService(); // 页面卸载前停止前台服务
};
// 发送通知到系统通知栏
function showNotification(title, content) {
    if (typeof plus !== 'undefined' && plus.push) {
        plus.push.createMessage(content, '', {
            title: title,
            cover: true, // 覆盖之前的同一通知
            sound: 'default' // 播放默认通知声音
        });
    } else {
        console.log('plus.push 不可用，请确保在真机上运行');
    }
}
