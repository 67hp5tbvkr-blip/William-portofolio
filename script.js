{\rtf1\ansi\ansicpg1252\cocoartf2868
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 const API_KEY = "MET_TA_NOUVELLE_CLE_ICI";\
\
const PLAYLISTS = \{\
  showreel: "PLJpwSH_unsgIN3bCbNm-7RSkpsem3VbFM",\
  trailer: "PLJpwSH_unsgI39IXHReNTR9w0hScxuLki",\
  clip: "PLJpwSH_unsgJBZNUqjH7zSsms_QcwmWNc",\
  capture: "PLJpwSH_unsgJVCaxQdOiQ7UIJvl2SxKCV",\
  interview: "PLJpwSH_unsgIyofHxEz-kRSEgMPZia5DH"\
\};\
\
const grid = document.getElementById("grid");\
const status = document.getElementById("status");\
\
let videos = [];\
\
/* -------------------------\
   FETCH YOUTUBE (SAFE)\
-------------------------- */\
async function fetchPlaylist(id)\{\
  try \{\
    const res = await fetch(\
      `https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&maxResults=25&playlistId=$\{id\}&key=$\{API_KEY\}`\
    );\
\
    const data = await res.json();\
\
    if (!data.items) return [];\
\
    return data.items.map(v => (\{\
      title: v.snippet.title,\
      id: v.snippet.resourceId.videoId,\
      thumb: v.snippet.thumbnails?.medium?.url\
    \}));\
\
  \} catch (e) \{\
    console.log("API error", e);\
    return [];\
  \}\
\}\
\
/* -------------------------\
   LOAD ALL VIDEOS\
-------------------------- */\
async function load()\{\
  let all = [];\
\
  for(let key in PLAYLISTS)\{\
    const data = await fetchPlaylist(PLAYLISTS[key]);\
    all.push(...data);\
  \}\
\
  videos = all;\
  render();\
\}\
\
/* -------------------------\
   RENDER GRID\
-------------------------- */\
function render()\{\
  grid.innerHTML = "";\
\
  if(videos.length === 0)\{\
    status.innerText = "API YouTube indisponible ou cl\'e9 invalide";\
    return;\
  \}\
\
  status.style.display = "none";\
\
  videos.forEach(v => \{\
    const div = document.createElement("div");\
    div.className = "card";\
\
    div.innerHTML = `\
      <img src="$\{v.thumb\}">\
      <p>$\{v.title\}</p>\
    `;\
\
    div.onclick = () => openVideo(v.id);\
\
    grid.appendChild(div);\
  \});\
\}\
\
/* -------------------------\
   LIGHTBOX\
-------------------------- */\
function openVideo(id)\{\
  document.getElementById("lightbox").style.display = "flex";\
  document.getElementById("player").src =\
    `https://www.youtube.com/embed/$\{id\}?autoplay=1`;\
\}\
\
document.getElementById("close").onclick = () => \{\
  document.getElementById("lightbox").style.display = "none";\
  document.getElementById("player").src = "";\
\};\
\
load();}