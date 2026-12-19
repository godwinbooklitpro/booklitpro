(function () {
"use strict";
document.documentElement.classList.add("ready");

/* Set to false to hide all prices and packages */
var SHOW_PRICING = true;

var EMAIL = "godwinf.booklitpro@gmail.com";
var FB = "https://www.facebook.com/profile.php?id=61595903574852";
var page = document.body.getAttribute("data-page") || "home";

function $(s, r) { return (r || document).querySelector(s); }
function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
function money(n) { return "$" + n.toLocaleString("en-US"); }
function param(k) { try { return new URLSearchParams(location.search).get(k); } catch (e) { return null; } }

/* ---------- DATA ---------- */
var S = [
{e:"📚",n:"Book Publishing Guidance & Setup",c:"Publishing",u:"",
 d:"Get your book set up on the right platforms, the right way, from the very start.",
 w:["Help you choose between KDP, IngramSpark and other platforms","Set up your author and book accounts correctly","Check your formatting, trim size and file requirements","Prepare your book details so nothing delays your release","Answer your questions in plain language"],
 o:"A book that is published correctly, with no avoidable mistakes holding back your release.",
 q:"My goal is simple. You finish this step knowing your book is set up properly and understanding why.",
 p:[["Basic",497,0,["Platform recommendation","One platform account setup","Basic file review","14 days of email support"]],
    ["Professional",997,1,["Everything in Basic","Setup on two platforms","Full file and formatting review","Category and pricing guidance","One video call walkthrough"]],
    ["Premium",1497,0,["Everything in Professional","Setup on all major platforms","Print and ebook coordination","Release checklist","30 days of email support"]]]},
{e:"🔍",n:"Amazon Metadata Optimization",c:"Optimization",u:"",
 d:"Make your book listing clearer, easier to find and easier to say yes to.",
 w:["Review your title, subtitle and description","Choose the best categories for your book","Write a description that speaks to your reader","Select backend keywords that fit your genre","Compare your listing with similar books"],
 o:"A listing that is clearer, easier to find and easier to say yes to.",
 q:"Your listing is a shop window. I make sure it shows the right things to the right readers.",
 p:[["Starter",297,0,["Description rewrite","All keyword slots filled","Category review"]],
    ["Growth",597,1,["Everything in Starter","Title and subtitle review","Comparison with 5 similar books","Two rounds of changes"]],
    ["Dominance",997,0,["Everything in Growth","Full listing audit","Comparison with 10 similar books","Three rounds of changes","30 day follow up check"]]]},
{e:"🔑",n:"Advanced Keyword Research",c:"Optimization",u:"",
 d:"Find the exact words your readers type when they look for books like yours.",
 w:["Find phrases real readers search for","Study the competition for each phrase","Group keywords by buying intent","Match keywords to your categories","Deliver a clear list you can use right away"],
 o:"A keyword list built on what readers actually search for.",
 q:"Good keywords are simply the words your readers already use. I help you find them.",
 p:[["Essential",197,0,["25 researched keywords","Short competition notes","Delivered as a simple document"]],
    ["Advanced",397,1,["Everything in Essential","75 researched keywords","Grouped by reader intent","Category suggestions"]],
    ["Complete",697,0,["Everything in Advanced","150 researched keywords","Advertising keyword list","Review call to explain the results"]]]},
{e:"🖼️",n:"A+ Content Design",c:"Design",u:"",
 d:"Eye catching A+ modules that help visitors feel sure about buying.",
 w:["Plan the story your A+ modules will tell","Design banner and comparison modules","Write short, clear supporting text","Use your brand colours and fonts","Prepare files ready to upload"],
 o:"Built so more of your visitors become buyers.",
 q:"Readers decide in seconds. Your A+ content should help them feel sure.",
 p:[["Basic",397,0,["3 modules","One round of changes","Files ready to upload"]],
    ["Professional",797,1,["Everything in Basic","5 modules","Comparison chart","Two rounds of changes"]],
    ["Premium",1297,0,["Everything in Professional","7 modules","Series and author modules","Three rounds of changes","Mobile preview check"]]]},
{e:"🌐",n:"Website Creation & Development",c:"Development",u:"",
 d:"A professional author website that you own and control.",
 w:["Plan pages and layout around your readers","Design a clean, mobile friendly site","Add your books, bio and sign up form","Connect your email list","Set up the basics for search engines"],
 o:"A professional home on the internet that you own and control.",
 q:"Your website is the one place no platform can take away from you.",
 p:[["Starter",1497,0,["Up to 5 pages","Mobile friendly design","Contact form","Email sign up form"]],
    ["Professional",2997,1,["Everything in Starter","Up to 10 pages","Book pages with buy links","Blog setup","Basic search engine setup"]],
    ["Premium",4997,0,["Everything in Professional","Fully custom design","Email automation setup","Series and reader magnet pages","60 days of support"]]]},
{e:"🎯",n:"Sales Funnel Marketing",c:"Marketing",u:"",
 d:"A friendly path that turns visitors into subscribers and subscribers into readers.",
 w:["Map the path from stranger to reader to fan","Build a reader magnet and landing page","Set up your welcome email sequence","Connect your sign up form to your email tool","Review the numbers with you after launch"],
 o:"A clear path that turns interested visitors into subscribers and buyers.",
 q:"A funnel is just a friendly path. I make sure every step makes sense to your reader.",
 p:[["Launch",997,0,["One landing page","Reader magnet setup","3 welcome emails"]],
    ["Scale",1997,1,["Everything in Launch","5 email sequence","Buy link tracking","Simple report after 30 days"]],
    ["Automate",3497,0,["Everything in Scale","Full email automation","Segmentation by reader interest","Monthly improvements for 2 months"]]]},
{e:"🎬",n:"Book Mockups & Trailer Production",c:"Design",u:"",
 d:"Beautiful mockups and a short trailer that make your book look as good as it reads.",
 w:["Create realistic 3D mockups of your book","Design social media graphics","Produce a short book trailer","Add music and text that fit your genre","Deliver formats for every platform"],
 o:"Eye catching visuals that make your book look as good as it reads.",
 q:"People share what looks good. I give your book something worth sharing.",
 p:[["Essential",297,0,["5 mockup images","Social media sizes included"]],
    ["Professional",597,1,["Everything in Essential","10 mockup images","A 30 second trailer","One round of changes"]],
    ["Cinematic",997,0,["Everything in Professional","A 60 second trailer","Custom animation","Versions for each social platform","Two rounds of changes"]]]},
{e:"🎧",n:"Audiobook Production",c:"Production",u:"",
 d:"Turn your book into an audiobook for readers who love to listen.",
 w:["Prepare your manuscript for narration","Match you with the right voice","Record, edit and master each chapter","Meet ACX and other platform standards","Help you upload and publish"],
 o:"Your book in a format many readers prefer.",
 q:"Some readers only listen. Your story deserves to reach them too.",
 p:[["AI Narration",497,0,["AI voice narration","Basic editing","Platform ready files"]],
    ["Professional",1997,1,["Professional human narrator","Full editing and mastering","Platform ready files","One round of corrections"]],
    ["Premium",3497,0,["Everything in Professional","Choose your narrator from auditions","Custom music intro and outro","Upload support","Two rounds of corrections"]]]},
{e:"📱",n:"TikTok Marketing",c:"Marketing",u:"/month",
 d:"Short videos that bring your book to readers who already love sharing stories.",
 w:["Plan content around your book and genre","Create and edit short videos","Write captions and choose hashtags","Post on a steady schedule","Share a monthly report of what is working"],
 o:"A steady presence where many readers already discover books, with real viral potential for the videos that connect.",
 q:"BookTok is about real people sharing real love for stories. I help you join in honestly.",
 p:[["Starter",497,0,["8 videos per month","Captions and hashtags","Monthly report"]],
    ["Growth",997,1,["Everything in Starter","16 videos per month","Trend research","Comment reply guidance"]],
    ["Viral",1997,0,["Everything in Growth","30 videos per month","Creator outreach","Weekly report","Monthly strategy call"]]]},
{e:"🛒",n:"TikTok Shop Accelerator",c:"Marketing",u:"",
 d:"Set up a TikTok Shop so readers can buy your book without leaving the app.",
 w:["Set up your TikTok Shop correctly","List your book with strong titles and images","Plan product videos and live selling ideas","Create offers and bundles","Guide you through shop rules and policies"],
 o:"A working shop where readers can buy your book without leaving the app.",
 q:"When a reader feels the spark, the buy button should be right there.",
 p:[["Setup",797,0,["Shop setup","3 product listings","Policy guidance"]],
    ["Accelerate",1497,1,["Everything in Setup","10 product listings","Bundle and offer planning","10 product videos"]],
    ["Dominate",2997,0,["Everything in Accelerate","Listings for your whole catalogue","Live selling plan","Affiliate and creator outreach","30 days of support"]]]},
{e:"🎥",n:"YouTube Placement",c:"Marketing",u:"",
 d:"Get your book in front of audiences on YouTube channels your readers already watch.",
 w:["Find channels your readers already watch","Prepare a short pitch and media kit","Reach out on your behalf","Agree the details of each placement in writing","Share what each placement delivers"],
 o:"Your book in front of audiences who already love your genre.",
 q:"Readers trust the voices they watch every week. I help your book meet them.",
 p:[["Basic",597,0,["Channel research","Pitch email writing","Outreach to 10 channels"]],
    ["Professional",1197,1,["Everything in Basic","Outreach to 25 channels","Media kit design","Follow up emails"]],
    ["Premium",2497,0,["Everything in Professional","Outreach to 50 channels","Placements agreed in writing","Performance report"]]]},
{e:"👥",n:"Book Club Placement",c:"Marketing",u:"",
 d:"Put your book into the hands of book clubs who love your kind of story.",
 w:["Find book clubs that read your genre","Prepare a discussion guide","Reach out with a friendly pitch","Offer copies to clubs that are interested","Follow up and gather feedback"],
 o:"Real readers talking about your book with each other.",
 q:"Book clubs read slowly and recommend loudly. That is a wonderful thing.",
 p:[["Starter",397,0,["Research of 15 clubs","Pitch writing","Discussion guide"]],
    ["Growth",797,1,["Everything in Starter","Outreach to 30 clubs","Reading guide design","Follow up emails"]],
    ["Community",1497,0,["Everything in Growth","Outreach to 60 clubs","Virtual visit planning","Author Q and A kit","Feedback report"]]]},
{e:"📣",n:"Social Media Marketing & Management",c:"Marketing",u:"/month",
 d:"A friendly, consistent presence on social media that keeps readers close.",
 w:["Set up a content plan for your platforms","Design posts, graphics and short videos","Write captions in your voice","Post on a schedule","Give reply guidance and monthly reporting"],
 o:"A consistent, friendly presence that keeps readers close.",
 q:"Readers follow people, not just books. I help your voice come through.",
 p:[["Essential",797,0,["2 platforms","12 posts per month","Monthly report"]],
    ["Professional",1497,1,["Everything in Essential","3 platforms","20 posts per month","Story and reel content","Community reply guidance"]],
    ["Premium",2997,0,["Everything in Professional","4 platforms","30 posts per month","Paid advertising advice","Weekly check in call"]]]},
{e:"🧠",n:"Strategic Book Positioning",c:"Strategy",u:"",
 d:"Find what makes your book different and say it so the right reader says, that is for me.",
 w:["Study your book, your reader and your competitors","Find what makes your book different","Craft your positioning statement","Refine your title, tagline and pitch","Create a clear marketing roadmap"],
 o:"A clear message that makes the right reader think, that book is for me.",
 q:"Before spending a cent on ads, know exactly who your book is for and why.",
 p:[["Analysis",1497,0,["Market and reader analysis","Review of 10 competing books","Written report"]],
    ["Transformation",2997,1,["Everything in Analysis","Positioning statement","Tagline and pitch writing","One strategy call"]],
    ["Complete",4997,0,["Everything in Transformation","90 day marketing roadmap","Listing and website message review","Two follow up calls"]]]}
];

var G = [
["💕","Romance","Readers who love feeling every moment."],
["🐉","Fantasy","Worlds that readers want to live in."],
["🔎","Mystery and Thriller","Page turners that keep people up late."],
["🚀","Science Fiction","Big ideas for curious minds."],
["🏰","Historical Fiction","The past, brought back to life."],
["✒️","Literary Fiction","Thoughtful stories for thoughtful readers."],
["🌟","Young Adult","Honest stories for growing hearts."],
["🧸","Children's Books","Reaching parents, teachers and little readers."],
["📖","Memoir","Real lives, told with courage."],
["🌱","Self Help","Practical books that change habits."],
["💼","Business","Ideas for leaders and builders."],
["🕊️","Christian and Inspirational","Faith filled stories and guidance."],
["🌙","Poetry","Quiet words that stay with people."],
["🕯️","Horror","Chills for readers who love a fright."]
];

var CHK = ["Final edit and proofread finished","Cover designed and approved","Book description written","Categories and keywords chosen","Author photo and short bio ready","Author website or landing page live","Email sign up form set up","Early readers invited","Launch week posts drafted","Buy links tested on every platform","Thank you message for supporters written","Plan for asking readers for honest reviews"];

var NAV = [["index.html","Home","home"],["about.html","About","about"],["services.html","Services","services"],["method.html","My Method","method"],["genres.html","Genres","genres"],["toolkit.html","Free Toolkit","toolkit"],["faq.html","FAQ","faq"],["contact.html","Contact","contact"]];

/* ---------- Texas clock ---------- */
function ctNow() {
  var d = new Date(), tz = "America/Chicago", p = {};
  new Intl.DateTimeFormat("en-US", {timeZone: tz, weekday: "short", hour: "numeric", minute: "2-digit", hour12: true})
    .formatToParts(d).forEach(function (x) { p[x.type] = x.value; });
  var h = Number(new Intl.DateTimeFormat("en-US", {timeZone: tz, hour: "numeric", hour12: false}).format(d)) % 24;
  var open = p.weekday !== "Sat" && p.weekday !== "Sun" && h >= 9 && h < 17;
  return {t: p.weekday + " " + p.hour + ":" + p.minute + " " + p.dayPeriod + " CT", open: open};
}
function tickClock() {
  var c = ctNow();
  $$(".ctclock").forEach(function (el) { el.textContent = c.t; });
  $$(".ctstate").forEach(function (el) {
    el.innerHTML = '<i class="dot' + (c.open ? "" : " off") + '"></i>' + (c.open ? "Open now" : "Closed now");
  });
}

/* ---------- Shared parts ---------- */
function logoHTML() {
  return '<a class="brand" href="index.html"><img class="logo-img" src="images/logo.png" alt="BookLitPro logo"><span>Book<b>Lit</b>Pro</span></a>';
}
function buildShell() {
  var tb = $("#topbar");
  if (tb) tb.innerHTML = '<div class="topbar"><div class="wrap"><span>📍 Texas, United States of America &nbsp;|&nbsp; <b class="ctclock"></b> &nbsp;|&nbsp; <span class="ctstate"></span></span><a href="' + FB + '" target="_blank" rel="noopener">Follow on Facebook</a></div></div>';
  var hd = $("#header");
  if (hd) {
    var li = NAV.map(function (n) {
      var cls = (n[2] === page ? "active" : "") + (n[2] === "contact" ? " nav-cta" : "");
      return '<li><a class="' + cls.trim() + '" href="' + n[0] + '">' + n[1] + '</a></li>';
    }).join("");
    hd.innerHTML = '<header class="hd"><div class="wrap">' + logoHTML() + '<button class="burger" aria-label="Open menu"><span></span><span></span><span></span></button><nav><ul>' + li + '</ul></nav></div></header>';
    $(".burger", hd).addEventListener("click", function () { $(".hd", hd).classList.toggle("open"); });
  }
  var cta = $("[data-cta]");
  if (cta) cta.outerHTML = '<section class="cta"><div class="wrap rv"><h2>Ready to talk about your book?</h2><p>The first conversation is free, friendly and comes with no pressure at all.</p><div class="btns"><a class="btn" href="contact.html">Book a Free Consultation</a><a class="btn btn-line" href="mailto:' + EMAIL + '">Email Me</a></div></div></section>';
  var ft = $("#footer");
  if (ft) ft.innerHTML = '<footer class="ft"><div class="wrap"><div class="fgrid"><div>' + logoHTML() + '<p>Honest, hands on book marketing for authors who want their stories to be found.</p></div><div><h4>Explore</h4><ul>' +
    NAV.map(function (n) { return '<li><a href="' + n[0] + '">' + n[1] + '</a></li>'; }).join("") +
    '</ul></div><div><h4>Contact</h4><ul><li>📍 Texas, United States of America</li><li>🕘 Monday to Friday, 9:00 AM to 5:00 PM CT</li><li>✉️ <a href="mailto:' + EMAIL + '">' + EMAIL + '</a></li><li>👍 <a href="' + FB + '" target="_blank" rel="noopener">Facebook</a></li></ul></div></div><div class="fbot"><span>© <b class="yr"></b> BookLitPro. All rights reserved.</span><span><a href="privacy.html">Privacy Policy</a><a href="terms.html">Terms</a></span></div></div></footer>';
  var yr = new Date().getFullYear();
  $$(".yr").forEach(function (e) { e.textContent = yr; });
  var up = new Date().toLocaleDateString("en-US", {month: "long", year: "numeric"});
  $$(".upd").forEach(function (e) { e.textContent = up; });
  var bar = document.createElement("div"); bar.id = "bar"; document.body.appendChild(bar);
  var top = document.createElement("button"); top.id = "top"; top.setAttribute("aria-label", "Back to top"); top.innerHTML = "↑"; document.body.appendChild(top);
  top.addEventListener("click", function () { window.scrollTo({top: 0, behavior: "smooth"}); });
  window.addEventListener("scroll", function () {
    var y = window.scrollY, h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (h > 0 ? y / h * 100 : 0) + "%";
    top.classList.toggle("show", y > 500);
    var hh = $(".hd"); if (hh) hh.classList.toggle("sc", y > 10);
  }, {passive: true});
  var ic = document.createElement("link"); ic.rel = "icon";
  ic.href = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#0a2351"/><text x="32" y="44" font-size="34" font-weight="800" text-anchor="middle" fill="#ffc21a" font-family="Arial">B</text></svg>');
  document.head.appendChild(ic);
}

/* ---------- Services ---------- */
function card(i) {
  var s = S[i];
  return '<article class="sv-card" data-cat="' + s.c + '"><div class="sv-top"><span class="sv-emoji">' + s.e + '</span><span class="sv-cat">' + s.c + '</span></div><h3>' + s.n + '</h3><p>' + s.d + '</p>' +
    (SHOW_PRICING ? '<div class="sv-from">Packages from <b>' + money(s.p[0][1]) + '</b>' + s.u + '</div>' : '') +
    '<div class="sv-btns"><button class="btn btn-blue btn-sm" data-open="' + i + '">View Details</button><button class="btn btn-ghost btn-sm" data-ask="' + i + '">Ask About This Service</button></div></article>';
}
function renderCards() {
  var h = $("#homeSv");
  if (h) h.innerHTML = [0, 1, 5, 8, 11, 13].map(card).join("");
  var g = $("#svcGrid");
  if (g) g.innerHTML = S.map(function (s, i) { return card(i); }).join("");
  var f = $("#svcFilter");
  if (f) {
    var cats = ["All"]; S.forEach(function (s) { if (cats.indexOf(s.c) < 0) cats.push(s.c); });
    f.innerHTML = cats.map(function (c, k) { return '<button class="' + (k ? "" : "on") + '" data-f="' + c + '">' + c + '</button>'; }).join("");
    f.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      $$("button", f).forEach(function (x) { x.classList.remove("on"); }); b.classList.add("on");
      $$(".sv-card", g).forEach(function (c) {
        c.style.display = (b.dataset.f === "All" || c.dataset.cat === b.dataset.f) ? "" : "none";
      });
    });
  }
}
var modal, lastFocus;
function buildModal() {
  modal = document.createElement("div"); modal.className = "modal"; modal.setAttribute("role", "dialog"); modal.setAttribute("aria-modal", "true");
  modal.innerHTML = '<div class="mbox"><button class="mclose" aria-label="Close">&times;</button><div id="mbody"></div></div>';
  document.body.appendChild(modal);
  modal.addEventListener("click", function (e) { if (e.target === modal || e.target.closest(".mclose")) closeSvc(); });
  document.addEventListener("keydown", function (e) {
    if (!modal.classList.contains("open")) return;
    if (e.key === "Escape") closeSvc();
    if (e.key === "Tab") {
      var f = $$("button", modal); if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
}
function openSvc(i) {
  var s = S[i]; if (!s) return;
  var pk = "";
  if (SHOW_PRICING) {
    pk = '<h4 class="ptitle">Choose Your Package</h4><div class="pkgs">' + s.p.map(function (p) {
      return '<div class="pk' + (p[2] ? " rec" : "") + '">' + (p[2] ? '<span class="badge">Recommended</span>' : '') +
        '<h5>' + p[0] + '</h5><div class="price">' + money(p[1]) + '<small>' + s.u + '</small></div><ul>' +
        p[3].map(function (f) { return '<li' + (f.indexOf("Everything in") === 0 ? ' class="ev"' : '') + '>' + f + '</li>'; }).join("") +
        '</ul><p class="neg">💬 Price is slightly negotiable</p><button class="btn btn-sm" data-ask="' + i + '" data-tier="' + p[0] + '">Choose ' + p[0] + '</button></div>';
    }).join("") + '</div>';
  } else {
    pk = '<div class="center"><button class="btn" data-ask="' + i + '">Ask About This Service</button></div>';
  }
  $("#mbody").innerHTML = '<div class="mhead"><span class="sv-emoji big">' + s.e + '</span><div><span class="sv-cat">' + s.c + '</span><h2>' + s.n + '</h2><p>' + s.d + '</p></div></div>' +
    '<div class="mgrid"><div><h4>What We Do</h4><ul class="ticks">' + s.w.map(function (x) { return '<li>' + x + '</li>'; }).join("") + '</ul></div>' +
    '<div class="outcome"><h4>Real Outcome</h4><p class="oc">' + s.o + '</p><blockquote>“' + s.q + '”<cite>Godwin Feranmi</cite></blockquote></div></div>' + pk +
    '<p class="mnote">Every project starts with a free consultation. Your written proposal confirms the final scope and price before any work begins, so there are no surprises.</p>';
  lastFocus = document.activeElement;
  modal.classList.add("open"); document.body.style.overflow = "hidden";
  modal.scrollTop = 0; $(".mclose", modal).focus();
}
function closeSvc() {
  modal.classList.remove("open"); document.body.style.overflow = "";
  if (lastFocus && lastFocus.focus) lastFocus.focus();
}
function goAsk(i, tier) {
  location.href = "contact.html?service=" + encodeURIComponent(S[i].n) + (tier ? "&tier=" + encodeURIComponent(tier) : "");
}

/* ---------- Genres, marquee, rotator ---------- */
function renderGenres() {
  var g = $("#genreGrid");
  if (g) g.innerHTML = G.map(function (x) {
    return '<a class="card gcard" href="contact.html?genre=' + encodeURIComponent(x[1]) + '"><div class="ico">' + x[0] + '</div><h3>' + x[1] + '</h3><p>' + x[2] + '</p><span>Talk about your book →</span></a>';
  }).join("");
  var t = $("#track");
  if (t) {
    var chips = G.map(function (x) { return '<span class="chip">' + x[0] + " " + x[1] + '</span>'; }).join("");
    t.innerHTML = chips + chips;
  }
  var r = $("#rot");
  if (r) {
    var k = 0;
    setInterval(function () {
      r.classList.add("sw");
      setTimeout(function () { k = (k + 1) % G.length; r.textContent = G[k][1]; r.classList.remove("sw"); }, 350);
    }, 2400);
  }
}

/* ---------- Contact prefill ---------- */
function contactPage() {
  var sv = $("#f-sv"); if (!sv) return;
  var gn = $("#f-genre"), msg = $("#f-msg");
  sv.innerHTML = '<option value="">Not sure yet</option>' + S.map(function (s) { return '<option>' + s.n + '</option>'; }).join("");
  gn.innerHTML = '<option value="">Choose a genre</option>' + G.map(function (x) { return '<option>' + x[1] + '</option>'; }).join("") + '<option>Something else</option>';
  var ps = param("service"), pt = param("tier"), pg = param("genre");
  if (ps) {
    sv.value = ps;
    if (sv.value === ps && pt) msg.value = "I am interested in the " + pt + " package for " + ps + ". ";
    else if (sv.value === ps) msg.value = "I would like to know more about " + ps + ". ";
  }
  if (pg) gn.value = pg;
}

/* ---------- Toolkit ---------- */
function toolkit() {
  var d = $("#relDate"), o = $("#planOut");
  if (d) {
    var steps = [[-84, "12 weeks before", "Lock your title, subtitle, categories and keywords"], [-70, "10 weeks before", "Finish your cover and book description"], [-56, "8 weeks before", "Invite your early readers"], [-42, "6 weeks before", "Set up your author website and email list"], [-28, "4 weeks before", "Send early copies to your readers"], [-14, "2 weeks before", "Draft your launch week posts"], [-7, "1 week before", "Final check of every link and listing"], [0, "Launch day", "Share your book with the world"], [7, "1 week after", "Thank your readers and kindly ask for honest reviews"], [30, "1 month after", "Look at what worked and plan your next step"]];
    var draw = function () {
      if (!d.value) { o.innerHTML = '<li class="muted">Pick your release date to see your plan.</li>'; return; }
      var base = new Date(d.value + "T12:00:00");
      o.innerHTML = steps.map(function (s) {
        var x = new Date(base.getTime() + s[0] * 864e5);
        return '<li><b>' + x.toLocaleDateString("en-US", {month: "short", day: "numeric", year: "numeric"}) + '</b><span>' + s[2] + '<em>' + s[1] + '</em></span></li>';
      }).join("");
    };
    d.addEventListener("input", draw); draw();
  }
  var box = $("#chk");
  if (box) {
    var saved = {}; try { saved = JSON.parse(localStorage.getItem("blp_checklist") || "{}"); } catch (e) {}
    box.innerHTML = CHK.map(function (t, i) { return '<label class="ck"><input type="checkbox" data-i="' + i + '"' + (saved[i] ? " checked" : "") + '><span>' + t + '</span></label>'; }).join("");
    var upd = function () {
      var n = $$("input:checked", box).length; $("#chkProg").textContent = n + " of " + CHK.length + " done";
    };
    box.addEventListener("change", function (e) {
      saved[e.target.dataset.i] = e.target.checked;
      try { localStorage.setItem("blp_checklist", JSON.stringify(saved)); } catch (x) {}
      upd();
    });
    upd();
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-copy]"); if (!b) return;
    var txt = $(b.dataset.copy).innerText;
    var done = function () { var old = b.textContent; b.textContent = "Copied ✓"; setTimeout(function () { b.textContent = old; }, 1800); };
    if (navigator.clipboard) navigator.clipboard.writeText(txt).then(done);
    else { var ta = document.createElement("textarea"); ta.value = txt; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove(); done(); }
  });
}

/* ---------- Reveal, counters, images, loader ---------- */
function reveal() {
  $$(".stg").forEach(function (g) {
    Array.prototype.forEach.call(g.children, function (c, i) { c.classList.add("rv"); c.style.transitionDelay = (i * 80) + "ms"; });
  });
  var els = $$(".rv");
  if (!("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("in"); }); return; }
  var io = new IntersectionObserver(function (en) {
    en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } });
  }, {threshold: .12});
  els.forEach(function (e) { io.observe(e); });
  var cio = new IntersectionObserver(function (en) {
    en.forEach(function (x) {
      if (!x.isIntersecting) return;
      var el = x.target, end = Number(el.dataset.count), st = null;
      var step = function (t) {
        if (!st) st = t; var p = Math.min((t - st) / 1400, 1);
        el.textContent = Math.round(end * p); if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step); cio.unobserve(el);
    });
  }, {threshold: .5});
  $$("[data-count]").forEach(function (e) { cio.observe(e); });
}
function fixImgs() {
  $$("img[data-ph],img.logo-img").forEach(function (im) {
    var bad = function () {
      if (im.classList.contains("logo-img")) {
        var t = document.createElement("span"); t.className = "blp-tile"; t.textContent = "BLP"; im.replaceWith(t);
      } else {
        var d = document.createElement("div"); d.className = (im.className + " ph").trim();
        d.innerHTML = "<span>" + im.getAttribute("data-ph") + "</span>"; im.replaceWith(d);
      }
    };
    if (im.complete && im.naturalWidth === 0) bad(); else im.addEventListener("error", bad, {once: true});
  });
}
function loader() {
  var seen = false; try { seen = sessionStorage.getItem("blp_seen"); } catch (e) {}
  if (seen) return;
  var l = document.createElement("div"); l.id = "loader";
  l.innerHTML = '<div><div class="ld-logo"><img class="logo-img" src="images/logo.png" alt=""></div><h2>Welcome.</h2><p>I am glad you are here.</p><div class="ld-bar"><i></i></div><small>Click anywhere to skip</small></div>';
  document.body.appendChild(l); document.body.style.overflow = "hidden";
  var gone = false;
  var done = function () {
    if (gone) return; gone = true; l.classList.add("out"); document.body.style.overflow = "";
    try { sessionStorage.setItem("blp_seen", "1"); } catch (e) {}
    setTimeout(function () { l.remove(); }, 700);
  };
  l.addEventListener("click", done); document.addEventListener("keydown", done, {once: true});
  setTimeout(done, 2400);
}

/* ---------- Start ---------- */
buildShell();
renderCards();
renderGenres();
contactPage();
toolkit();
if ($("#svcGrid")) {
  buildModal();
  var o = param("open"); if (o !== null && S[Number(o)]) setTimeout(function () { openSvc(Number(o)); }, 300);
}
document.addEventListener("click", function (e) {
  var op = e.target.closest("[data-open]");
  if (op) { var i = Number(op.dataset.open); if (modal) openSvc(i); else location.href = "services.html?open=" + i; return; }
  var ak = e.target.closest("[data-ask]");
  if (ak) goAsk(Number(ak.dataset.ask), ak.dataset.tier);
});
reveal();
fixImgs();
tickClock(); setInterval(tickClock, 30000);
loader();
})();
/* Use the logo as the favicon */
(function(){
  function setIcon(){
    document.querySelectorAll('link[rel*="icon"]').forEach(function(l){l.remove();});
    var l=document.createElement("link");
    l.rel="icon";
    l.type="image/png";
    l.href="images/logo.png?v=1";
    document.head.appendChild(l);
  }
  setIcon();
  window.addEventListener("load",setIcon);
})();