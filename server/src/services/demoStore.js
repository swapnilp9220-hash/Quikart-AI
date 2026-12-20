const bcrypt=require('bcryptjs');
const categories=[
 {name:'Fruits & Vegetables',icon:'🥬'},{name:'Dairy & Eggs',icon:'🥛'},{name:'Bakery',icon:'🥖'},{name:'Atta & Rice',icon:'🌾'},
 {name:'Snacks & Biscuits',icon:'🍪'},{name:'Beverages',icon:'🥤'},{name:'Household',icon:'🧼'}
];
const products=[
 {_id:'p1',name:'Fresh Royal Apples',category:'Fruits & Vegetables',price:149,mrp:199,unit:'1 kg',image:'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=500',description:'Crisp, sweet premium apples.',stock:80,featured:true,badge:'18% OFF'},
 {_id:'p2',name:'Yelakki Bananas',category:'Fruits & Vegetables',price:45,mrp:55,unit:'500 g',image:'https://images.unsplash.com/photo-1603833665858-e61d17a86224?w=500',description:'Naturally sweet bunch of bananas.',stock:100,featured:true,badge:'Bestseller'},
 {_id:'p3',name:'Farm Fresh Milk',category:'Dairy & Eggs',price:33,mrp:36,unit:'1 L',image:'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=500',description:'Pasteurized full cream milk.',stock:120,featured:true,badge:'Fresh'},
 {_id:'p4',name:'Whole Wheat Bread',category:'Bakery',price:48,mrp:55,unit:'400 g',image:'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500',description:'Soft whole wheat bread.',stock:60,featured:true,badge:'10% OFF'},
 {_id:'p5',name:'Free Range Eggs',category:'Dairy & Eggs',price:96,mrp:110,unit:'12 pcs',image:'https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=500',description:'Farm fresh nutritious eggs.',stock:70,featured:true,badge:'Save ₹14'},
 {_id:'p6',name:'Premium Basmati Rice',category:'Atta & Rice',price:189,mrp:220,unit:'1 kg',image:'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500',description:'Long grain aromatic rice.',stock:90,featured:false,badge:'14% OFF'},
 {_id:'p7',name:'Sharbati Atta',category:'Atta & Rice',price:279,mrp:310,unit:'5 kg',image:'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=500',description:'Stone-ground chakki wheat flour.',stock:50,featured:false,badge:'Family pack'},
 {_id:'p8',name:'Cola',category:'Beverages',price:38,mrp:40,unit:'750 ml',image:'https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=500',description:'Chilled refreshing cola.',stock:150,featured:true,badge:'Chilled'},
 {_id:'p9',name:'Chocolate Biscuits',category:'Snacks & Biscuits',price:30,mrp:35,unit:'120 g',image:'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=500',description:'Crispy chocolate cream biscuits.',stock:200,featured:true,badge:'New'},
 {_id:'p10',name:'Masala Potato Chips',category:'Snacks & Biscuits',price:20,mrp:25,unit:'52 g',image:'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=500',description:'Crunchy desi masala chips.',stock:180,featured:false,badge:'20% OFF'},
 {_id:'p11',name:'Fresh Tomato',category:'Fruits & Vegetables',price:35,mrp:45,unit:'1 kg',image:'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=500',description:'Juicy everyday tomatoes.',stock:100,featured:false,badge:'Fresh'},
 {_id:'p12',name:'Dish Wash Liquid',category:'Household',price:99,mrp:125,unit:'500 ml',image:'https://images.unsplash.com/photo-1528740561666-dc2479dc08ab?w=500',description:'Powerful grease-cutting liquid.',stock:75,featured:false,badge:'Save ₹26'}
];
const users=[{_id:'u-admin',name:'Admin',email:'admin@quickkart.ai',password:bcrypt.hashSync('Admin@123',10),role:'admin',phone:''},{_id:'u-demo',name:'Demo Customer',email:'demo@quickkart.ai',password:bcrypt.hashSync('Demo@123',10),role:'customer',phone:''}];
const carts={}; const orders=[];
module.exports={categories,products,users,carts,orders};
