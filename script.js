const PASSWORD = "2003";
const LETTER = `بدايه سنه جديده و احنا سوا
وإن شاء الله لآخر السنين هنكون سوا خليك متاكد انك اغلي حاجه عندي و اني هستناك العمر كله و انك دايما كنت و هتفضل أمان و راحه و دفي بالنسبالي
أنا عمري ما كنت متاكده من حاجه زي ما انا متاكده اني بحبك و بتمني من ربنا اننا نكون من نصيب بعض و نقعد أنا و انت علي الكنبه نفتكر كل ايامنا و ضحكنا و الطرق ال كنت بنمشي فيها في عز الشتا و احنا مش حاسين بحاجه غير أننا مبسوطين و صوت ضحكنا عالي و افتكر معاك كل مره قولتلي فيها بحبك في أول اليوم و نص اليوم و اخر اليوم و بالذات اخر اليوم دي
" انتي عارفه اني بحبك اوي " (غالبا بتبقا عايز تنام) بتطلع منك زي العسل
عايزاك تكون مطمن دايما أن أنا جنبك و معاك و هتفضل في عيني و في قلبي و في عقلي احلي و احن و أجدع راجل قابلته في حياتي
ربنا يخليك ليا و يحفظك من اى شر و تفضل دايما كويس عشان ده ال بيخليني كويسه
بحبك يا كوكيز ❤️...

« حبيبتك شهوذه »

(اه صحيح و احنا علي الكنبه مش هقولك فاكر لما خلتني استناك في جليم 🫡)`;

const $ = id => document.getElementById(id);
const song = $("song");
  $("pass").addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); unlock(); } });
$("enter").addEventListener("click", () => unlock());

const unlock = () => {
  if ($("pass").value !== PASSWORD) {
    $("error").textContent = "الباسورد غلط، جرب تاني";
    return;
  }
  $("lock").hidden = true;
  $("page").hidden = false;
  $("bg").hidden = false;
  $("bg").play().catch(() => {});
  song.play().catch(() => {});
};

$("seal").onclick = () => {
  $("envelope").classList.add("open");
  const chars = Array.from(LETTER);
  let i = 0;
  const timer = setInterval(() => {
    $("text").textContent += chars[i++];
    if (i >= chars.length) clearInterval(timer);
  }, 35);
};

for (let d = 1; d <= 31; d++) $("days").innerHTML += `<span>${d}</span>`;
for (let n = 1; n <= 8; n++)
  $("gallery").innerHTML += `<div class="polaroid"><img src="${n}.jpg" alt=""></div>`;

// الصورة اللي لسه ماتحطتش تفضل مربع رمادي
document.querySelectorAll("img").forEach(img =>
  img.onerror = () => img.src = "data:image/gif;base64,R0lGODlhAQABAIAAAJmZmQAAACH5BAAAAAAALAAAAAABAAEAAAICRAEAOw==");

const time = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
$("play").onclick = () => song.paused ? song.play() : song.pause();
song.onplay = () => { $("play").textContent = "⏸"; $("page").classList.add("playing"); };
song.onpause = () => { $("play").textContent = "▶"; $("page").classList.remove("playing"); };
song.onloadedmetadata = () => $("total").textContent = time(song.duration);
song.ontimeupdate = () => {
  $("now").textContent = time(song.currentTime);
  $("seek").value = song.currentTime / song.duration * 100 || 0;
};
$("seek").oninput = e => { if (song.duration) song.currentTime = e.target.value / 100 * song.duration; };
$("volume").oninput = e => song.volume = e.target.value;
$("back").onclick = () => song.currentTime = 0;
$("next").onclick = () => song.currentTime += 10;
song.volume = 0.8;

// ===== قلب النجوم =====
// اكتبي الـ10 جمل هنا بالترتيب (بين العلامتين "")
const SENTENCES = [
  "اول يوم اتقابلنا فيه و ركبنا العربيه سوا و جبتلي ايس كريم من بلبن بالنسبالي كان يوم فيه توتر كتير بس كنت مبسوطه و شكلك كان زي القمر",
  "اكتر حد فاهمني في الدنيا دي و بحس اد ايه انت شخص مريح و خفيف اوي علي قلبي و بقعد اتكلم معاك بالساعات براحتي من غير ما افكر ... شكرا انك خلتني اعيش احلي ايام حياتي",
  "الورد .. ركزت في كلامي و عرفت اني بحب الورد و فجئتني بيه . هتفضل من احلي الذكريات و المفاجآت ال عشتها في حياتي",
  "خروجتنا العشوائيه و جمله هناكل فين\nالوحش برجر ولا بوتستا ولا بينا ناكل كبده و لا اقولك لا لا يلا بيتزا لحد ما عملنا Special menu لينا احنا بس 😂",
  "حنيتك عليا في كل وقت حتي وقت الزعل و غيرتك عليا دايما و خوفك من اى حاجه ممكن تحصلي و غير الحاجات دي كتير بيخلوني اشوفك اجمل و احن راجل في الدنيا",
  "خلتني استنااااك في جليم في عز البررررد نص ساااعه بس ولا يهمك انا استناك العمر كله مش نص ساعه بس\n(بس ارجوك مش في السقعه)",
  "تلقائي بجري عليك في كل وقت و عمرك ما قصرت معايا في اى حاجه دايما بتكون صاحبي و حبيبي و ابني و بابايا\nدايما بتكون كل حاجه في اى حاجه ♥️",
  "ال spot بتاعتنا في المنتزه و انا قعده و شايفه ڤيو خطير مع اكتر شخص دافي في حياتي ، احساس نازل من الجنه",
  "مبسوطه ان انا داخله سنه جديده بيك و تسمحلي اني اقولك انها من احلي سنين عمرى\nحقيقي مش عايزه حاجه من الدنيا غير ان أفضل جنبك",
  "بحبك اوي يا بابا ♥️"
];

// نقط القلب (متماثلة يمين وشمال)، مع عقارب الساعة من النص اللي فوق
const points = [[0,-7],[7,-13],[14,-10],[15,-2],[9,6],[0,14],[-9,6],[-15,-2],[-14,-10],[-7,-13]];

function draw(tag, attrs) {
  const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const key in attrs) el.setAttribute(key, attrs[key]);
  $("stars").appendChild(el);
  return el;
}
const connect = (a, b) => draw("line",
  { x1: points[a][0], y1: points[a][1], x2: points[b][0], y2: points[b][1], pathLength: 1 });

let current = 0;
const stars = points.map(([x, y], i) => {
  const star = draw("g", { class: i ? "star" : "star glow", tabindex: 0, role: "button", "aria-label": `نجمة ${i + 1}` });
  const circle = document.createElementNS(star.namespaceURI, "circle");
  const shape = document.createElementNS(star.namespaceURI, "path");
  // نجمة لامعة بأربع أطراف
  shape.setAttribute("d", `M${x} ${y - 2}Q${x + .3} ${y - .3} ${x + 2} ${y}Q${x + .3} ${y + .3} ${x} ${y + 2}Q${x - .3} ${y + .3} ${x - 2} ${y}Q${x - .3} ${y - .3} ${x} ${y - 2}Z`);
  star.append(circle, shape);
  star.onclick = () => press(i);
  star.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); press(i); } };
  return star;
});

function press(i) {
  if (i > current) return; // لازم بالترتيب
  $("sentence").textContent = SENTENCES[i];
  $("star-photo").hidden = i !== SENTENCES.length - 1; // صورة النجمة العاشرة
  if (i < current) return; // نجمة اتداست قبل كده: اعرض جملتها تاني
  stars[i].classList.remove("glow");
  stars[i].classList.add("done");
  if (i > 0) connect(i - 1, i);
  current++;
  if (current < stars.length) {
    stars[current].classList.add("glow");
  } else {
    setTimeout(() => { connect(i, 0); $("stars").classList.add("complete"); }, 800);
  }
  stars.forEach(s => $("stars").appendChild(s)); // النجوم فوق الخطوط
}
