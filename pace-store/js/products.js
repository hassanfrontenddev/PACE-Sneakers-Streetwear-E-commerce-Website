/* Editorial sample catalog with locally bundled Microsoft Copilot generated visuals. */
const imageUrl = id => `assets/images/${id}.jpg`;
const FALLBACK_IMAGE = imageUrl('airflex-runner');
const PRODUCTS = [
 {id:'airflex-runner',name:'AirFlex Runner',category:'Sneakers',price:89.99,original:119.99,rating:4.9,newness:12,image:'airflex-runner',description:'A dynamic everyday runner with a sculpted silhouette, breathable feel and all-day comfort.',colors:['Red','Black','White'],sizes:['7','8','9','10','11','12'],specs:['Breathable upper','Cushioned sole','Everyday performance']},
 {id:'urban-classic',name:'Urban Classic Sneakers',category:'Sneakers',price:74.99,rating:4.8,newness:11,image:'urban-classic',description:'A timeless low-top with an easy street-ready shape and a clean finish.',colors:['Black','White'],sizes:['7','8','9','10','11','12'],specs:['Low-top silhouette','Rubber outsole','Everyday styling']},
 {id:'cloud-street-hoodie',name:'Cloud Street Hoodie',category:'Hoodies',price:49.99,original:64.99,rating:4.7,newness:10,image:'cloud-street-hoodie',description:'Your off-duty uniform: a relaxed, layer-friendly hoodie with a soft feel.',colors:['Grey','Black','Cream'],sizes:['S','M','L','XL'],specs:['Relaxed fit','Soft-touch fabric','Ribbed edges']},
 {id:'essential-oversized-tee',name:'Essential Oversized Tee',category:'T-Shirts',price:24.99,rating:4.8,newness:9,image:'essential-oversized-tee',description:'A heavyweight-feel everyday tee, cut with a laid-back oversized drape.',colors:['White','Black','Sand'],sizes:['S','M','L','XL'],specs:['Oversized cut','Crew neckline','Easy-care construction']},
 {id:'premium-puffer',name:'Premium Puffer Jacket',category:'Jackets',price:119.99,original:149.99,rating:4.9,newness:8,image:'premium-puffer',description:'A statement outer layer that delivers warmth and a strong seasonal silhouette.',colors:['Black','Olive'],sizes:['S','M','L','XL'],specs:['Padded outer','Zip front','Side pockets']},
 {id:'relaxed-cargo',name:'Relaxed Cargo Pants',category:'Pants',price:59.99,rating:4.6,newness:7,image:'relaxed-cargo',description:'Utility-inspired trousers with practical pockets and an easy relaxed leg.',colors:['Olive','Black','Stone'],sizes:['S','M','L','XL'],specs:['Relaxed leg','Cargo pockets','Comfort waistband']},
 {id:'minimal-leather',name:'Minimal Leather Sneakers',category:'Sneakers',price:99.99,rating:4.9,newness:6,image:'minimal-leather',description:'Refined low-profile sneakers designed to bring a polished edge to daily wear.',colors:['White','Cream'],sizes:['7','8','9','10','11','12'],specs:['Smooth-look upper','Minimal styling','Low-profile outsole']},
 {id:'vintage-graphic-tee',name:'Vintage Graphic Tee',category:'T-Shirts',price:29.99,original:39.99,rating:4.7,newness:5,image:'vintage-graphic-tee',description:'A vintage-inspired graphic tee that brings character to your everyday rotation.',colors:['Black','White'],sizes:['S','M','L','XL'],specs:['Classic graphic styling','Relaxed fit','Crew neckline']},
 {id:'daily-street-cap',name:'Daily Street Cap',category:'Accessories',price:19.99,rating:4.8,newness:4,image:'daily-street-cap',description:'A low-key everyday cap for finishing off a fit.',colors:['Black','Navy','Khaki'],sizes:[],specs:['Adjustable back','Curved brim','One size fits most']},
 {id:'urban-track-jacket',name:'Urban Track Jacket',category:'Jackets',price:79.99,rating:4.7,newness:3,image:'urban-track-jacket',description:'Technical attitude meets casual everyday layering in this versatile track-style jacket.',colors:['Black','Grey'],sizes:['S','M','L','XL'],specs:['Zip-front layer','Easy movement','Everyday essential']},
 {id:'classic-sweatpants',name:'Classic Sweatpants',category:'Pants',price:44.99,rating:4.6,newness:2,image:'classic-sweatpants',description:'A soft, relaxed staple made for comfort without losing shape.',colors:['Grey','Black'],sizes:['S','M','L','XL'],specs:['Relaxed fit','Elastic waistband','Everyday comfort']},
 {id:'everyday-crossbody',name:'Everyday Crossbody Bag',category:'Accessories',price:34.99,rating:4.8,newness:1,image:'everyday-crossbody',description:'Your out-the-door essential with compact, hands-free storage.',colors:['Black','Tan'],sizes:[],specs:['Adjustable strap','Zip closure','Compact storage']}
];
const CATEGORIES = [
 {name:'Sneakers',image:'airflex-runner'},
 {name:'Hoodies',image:'cloud-street-hoodie'},
 {name:'T-Shirts',image:'essential-oversized-tee'},
 {name:'Jackets',image:'urban-track-jacket'},
 {name:'Pants',image:'relaxed-cargo'},
 {name:'Accessories',image:'everyday-crossbody'}
];
