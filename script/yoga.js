const yogaCards = [
  {img:"../images/yoga1.webp", title:"TADASANA", info:"Mountain Pose"},
  {img:"../images/yoga2.jpg", title:"VRKSASANA", info:"Tree Pose"},
  {img:"../images/yoga2.webp", title:"TRIKONASANA", info:"Triangle"},
  {img:"../images/yoga3.jpg", title:"VIRABHADRASANA", info:"Warrior 1"},
  {img:"../images/yoga4.png", title:"ADHMUKHASVANNASANA", info:"Downward-Facing Dog"},
  {img:"../images/yoga5.jpg", title:"URDHAMUKHASVASANA", info:"Upward-Facing Dog"},
  {img:"../images/yoga6.jpg", title:"PASHIMOTTANASANA", info:"Seated Forward Fold"},
  {img:"../images/yoga7.jpg", title:"SETUBANDHASANA", info:"Bridge Pose"},
  {img:"../images/yoga8.jpg", title:"BADDHA KONASANA", info:"Butterfly Pose"},
  {img:"../images/yoga9.jpg", title:"SETUBANDHASANA", info:"Bridge Pose"},
  {img:"../images/yoga10.png", title:"BALASANA", info:"Child's Pose"},
  {img:"../images/name.webp", title:"ARDHA MATSYENDRASANA", info:"Half Spinal Twist"},
  {img:"../images/name1.webp", title:"MARJARYASANA", info:"Cat Pose"},
  {img:"../images/name2.webp", title:"BITILASANA", info:"Cow Pose"},
  {img:"../images/name3.jpg", title:"VIPARITA KARANI", info:"Legs-Up-The-Wall"},
  {img:"../images/name4.webp", title:"SUKHASANA", info:"Easy Pose"},
  {img:"../images/name5.png", title:"VAJRASANA", info:"Thunderbolt Pose"},
  {img:"../images/name6.avif", title:"UTKATASANA", info:"Chair Pose"},
  {img:"../images/name7.avif", title:"ANANDA BALASANA", info:"Happy Baby Pose"},
  {img:"../images/name8.avif", title:"MATSYASANA", info:"Fish Pose"},
  {img:"../images/name9.webp", title:"HALASANA", info:"Plow Pose"},
  {img:"../images/name10.png", title:"SHAVASANA", info:"Corpse Pose"},
  {img:"../images/rm.jpg", title:"ARDHA CHAKRASANA", info:"Half Wheel Pose"},
  {img:"../images/rm1.avif", title:"PARSVAKONASANA", info:"Side Angle Pose"},
  {img:"../images/rm3.jpg", title:"PADMASANA", info:"Lotus Pose"},
  {img:"../images/rm4.jpg", title:"GOMUKHASANA", info:"Cow Face Pose"},
  {img:"../images/rm5.jpg", title:"DHANURASANA", info:"Bow Pose"},
  {img:"../images/rm6.jpeg", title:"VAKRASANA", info:"Twisted Pose"},
  {img:"../images/Vakrasanarm2.jpg", title:"VAKRASANA", info:"Twisted Pose"}
];

const container = document.getElementById("yogaCards");
yogaCards.forEach(card => {
  container.innerHTML += `
    <div class="card">
      <img src="${card.img}" class="card-img">
      <p class="card-title">${card.title}</p>
      <p class="card-info">${card.info}</p>
    </div>
  `;
});