var MESSAGES = {
    joepavin: `Dear Pjay,
    You've made it through another year.
    I know things haven't always gone according to plan. There were days you questioned yourself, days you felt behind, days you didn't know what to do next and days when the weight of everything felt too heavy.
    But I'm proud of you for still having dreams.
    
    I'm proud that you haven't abandoned your desire to become a better person, a skilled developer and someone capable of creating a better life.
    As you enter another year, I want you to make a promise to yourself.
    
    Stop making excuses for the things you can change. Stop blaming yourself for the things you cannot control. Stop giving people the power to determine your worth.
    Be patient with your progress, but never become comfortable with standing still.
    
    Take your education seriously. Develop your skills. Manage your money. Take care of your body. Be kind to your family. Choose your friends wisely. Love genuinely, but never lose yourself trying to keep someone.
    You don't need to prove anything to everyone.
    You just need to become someone your younger self would be proud of and your future self would thank.
    You may not have everything you want today, but you still have time to build it.
    2027 isn't about becoming perfect. It's about becoming consistent.
    
    With love and forgiveness,
    Me.
    `,
    agnes: ` Hello Grannie,
    
    First of all is to wish you a Happy 66th birthday.
    May you live long to see your all your Grandchildren succeed in life.
    
    Thank you for always being there for me through my highs and lows. Your love, kindness and support means more than words can express.
    May God bless you with many more years of happiness, good health and peace.
    
    Wishing you a Merry Christmas and a prosperous joy-filled New Year.
    `,
    leah: ` Merrry Christmas Aunty!❤️
    
    I honestly don't have enough words to thank you for always coming through for me, especially during the most difficult moments:
    From helpng with gas, moving to a new house and generally taking care of my household needs when mom was unwell.
    
    You've shown us what genuine love and family support look like. Even from miles away you've never made your family feel alone.
    
    I pray God blesses you abundantly, rewards your kindness, and good health, happiness and success. Thank you for being a pillar of support. 
    
    Wishing you and uncle a Merry Christmas and a Happy New Year.❤️🎄
    `,
    priscilla: `Merry Christmas to you and your entire family!❤️
    
    I want to sincerely thank you for the love care support you've shown me.
    Aunty ,thank you for always being there for me emotionally, and let Uncle John know I'm thankful for the wisdom, life advice and guidance he's shared with me.

    From hosting me in your home to helping with stock and supporting my growth, you've both played a specaial role in my life. I never take any of it for granted.
    May God continue blessing your home, strengthen your family and reward you for every kindness you've shown me.

    Wishing you all a Merry Christmas and a prosperous,peaceful New Year.Much love and appreciation!❤️🎄
    `,
    gladys: `Merry Christtmas, Mum!❤️
    I honestly don't think words will ever be enough to express how grateful I am to have you.
    Thanks for always showing up for me, supporting me in every  possible way and making sure I have what I need regardless of the circumstances.
    Your sacrifices, love, patience and willingness to provide even when things aren't easy means more to me than you know.
    
    Thank you for being my safe place, my biggest supporter and one person I can always count on. I pray that God blesses you with good health, peace, happiness and many more beautiful years.
    
    May the coming year bring you the same love and kindness you've always given me.
    I love you, Mum.❤️🎄
    `,
    rodah: `Merry Christmas, Auntie Kui!❤️
    I want to take a moment to appreciate you for the incredible love and kindness you've shown me.
    
    This year you made my birthday feel more special than ever before, and that's something I'll  always remember. 
    
    Beyond that thank you for stepping in during difficult moments, helping with my stock and rent when Mum couldn't manage, and being there  emotionally when I needed someone. Even though you are miles away, your presence has always been felt
    
    I don't take any of your sacrifices for granted. May God bless you abundantly, reward your generosity and fill your life with happiness,good health and endless opportunities.
    
    Thank you for being such a special part of my life. Wishing you a merry christmas and a Wonderful New year!❤️🎄
    `,
    faith: `Merry Christmas, Auntie Fay! ❤️
    I want to appreciate you for being such a wonderful part of my life. Thank you for always being there emotionally, sharing little life lessons with me and coming through even in the simplest ways, including making sure I get my eggs 😂❤️.
    I also love how you always involve me in fun activities and make sure I get to enjoy life a little. Being the youngest aunt, you bring a special kind of energy, friendship and fun into the family. 
    
    I appreciate every little thing you do, even the things that might seem small to you. May God bless you abundantly, keep you happy and reward your beautiful heart. 
    
    Wishing you a Merry Christmas and a wonderful New Year. Much love, Auntie! ❤️🎄`
};
var DEFAULT = "Wishing you joy, love and peace this Christmas!";
var FROM = "With love, Joepavin";
var TEST_MODE = false;


var flakes = document.getElementById('snow');
for (var i = 0; i < 40; i++) {
    var f = document.createElement('div');
    f.className = 'flake';
    f.textContent = '❄️';
    f.style.left = Math.random() * 100 + '%';
    f.style.fontSize = ( 10 +  Math.random() * 18) + 'px';
    f.style.animationDuration = (6 + Math.random() * 8) + 's';
    flakes.appendChild(f);
}

function christmasStart() {
    return new Date(new Date().getFullYear(), 11, 25, 0, 0, 0);
}


function tick() {
    var diff = christmasStart() - new Date();
    var el = document.getElementById('count');
    if (diff <= 0){
        el.innerHTML = '<b>🎅 It\u2019s Christmas!</b>'; return;
    }
    var d = Math.floor(diff/864e5), 
        h = Math.floor(diff % 864e5 / 36e5),
    m = Math.floor(diff % 36e5 / 6e4), 
    s = Math.floor(diff % 6e4 / 1e3);
    el.innerHTML = [[d,'days'],[h,'hrs'],[m,'min'],[s,'sec']].map(function (x){
        return '<div><b>' +x[0] + '</b><span>' + x[1] + '</span></div>';
    }).join('');
}
tick();
setInterval(tick, 1000);

function firstName() {
    var full = document.getElementById('name').value.trim();
    return full.split(' ')[0].toLowerCase();
}

document.getElementById('name').addEventListener('input', function() {
    document.getElementById('who').textContent = this.value.trim();
})


function openGift() {
    var name = firstName();
    var text = document.getElementById('text');
    var box = document.getElementById('msg');

    if (!name) {
        text.textContent = 'Please type your firstname.';
    } else if (!TEST_MODE && new Date() < christmasStart()) {
        text.textContent = 'Your gift is waiting! Come back on Christmas at 12:00 a.m. 🎁';     
    } else {
        var msg = MESSAGES[name] || DEFAULT;
        text.textContent = msg + ' ' + FROM;
        document.getElementById('gift').classList.add('open');

        var music = document.getElementById('music');
        music.volume = 0.6;
        music.play();
    }
    box.classList.add('show');
}



document.getElementById('btn').onclick = openGift;
document.getElementById('gift').onclick = openGift;