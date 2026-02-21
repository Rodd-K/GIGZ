import { useState } from "react";

// ─── DATA ────────────────────────────────────────────────────────────────────

const COUNTIES = [
  "Nairobi","Mombasa","Kisumu","Nakuru","Eldoret","Kiambu","Machakos",
  "Kajiado","Uasin Gishu","Meru","Kilifi","Kwale","Nyeri","Kakamega",
  "Kisii","Siaya","Migori","Homa Bay","Bungoma","Trans Nzoia","Garissa",
  "Mombasa","Lamu","Taita Taveta","Turkana","Marsabit","Isiolo","Tharaka Nithi",
  "Embu","Kitui","Makueni","Nyandarua","Laikipia","Samburu","West Pokot",
  "Elgeyo Marakwet","Nandi","Baringo","Kericho","Bomet","Vihiga","Busia",
  "Siaya","Homa Bay","Migori","Kisii","Nyamira","Narok","Murang'a","Kirinyaga"
];

const CATEGORIES = [
  { label:"All", emoji:"✨" },
  { label:"Delivery", emoji:"🛵" },
  { label:"Cleaning", emoji:"🧹" },
  { label:"Electric", emoji:"⚡" },
  { label:"Plumbing", emoji:"🔧" },
  { label:"Painting", emoji:"🖌️" },
  { label:"Security", emoji:"🛡️" },
  { label:"Driving", emoji:"🚗" },
  { label:"Catering", emoji:"🍽️" },
  { label:"Retail", emoji:"🛍️" },
  { label:"Mason", emoji:"🧱" },
  { label:"Welding", emoji:"🔩" },
];

const GIGS = [
  { id:1, title:"Delivery Rider Needed", employer:"QuickMart Supermarket", county:"Nairobi", area:"Westlands", category:"Delivery", emoji:"🛵", pay:1800, payType:"day", duration:"3 days", posted:"2 hrs ago", verified:true, urgent:true, slots:3, whatsapp:"254712345678", description:"We need reliable riders with own motorbike for supermarket deliveries in Westlands and surrounds. Fuel allowance included.", requirements:["Own motorbike","Valid driving licence","Smartphone"], status:"active" },
  { id:2, title:"Event Waiters & Waitresses", employer:"Nairobi Catering Co.", county:"Nairobi", area:"Karen", category:"Catering", emoji:"🍽️", pay:1500, payType:"day", duration:"2 days", posted:"5 hrs ago", verified:true, urgent:false, slots:8, whatsapp:"254723456789", description:"Experienced waiters needed for a corporate gala dinner this weekend. Smart dress code. Meals provided.", requirements:["Smart dress code","Hospitality experience","Punctual"], status:"active" },
  { id:3, title:"House Cleaner - Apartment", employer:"Private Client", county:"Nairobi", area:"Kilimani", category:"Cleaning", emoji:"🧹", pay:1200, payType:"day", duration:"1 day", posted:"1 hr ago", verified:false, urgent:true, slots:1, whatsapp:"254734567890", description:"Need thorough cleaning of a 3-bedroom apartment. Cleaning supplies provided. Must be available tomorrow morning.", requirements:["Available tomorrow","Cleaning experience"], status:"pending" },
  { id:4, title:"Sales Promoter - Electronics", employer:"TechMart Kenya", county:"Nairobi", area:"CBD", category:"Retail", emoji:"🛍️", pay:2000, payType:"day", duration:"1 week", posted:"3 hrs ago", verified:true, urgent:false, slots:5, whatsapp:"254745678901", description:"Promote electronics products in our CBD store. Good communication skills required. Commission on top of daily pay.", requirements:["Good communication","Sales experience","Presentable"], status:"active" },
  { id:5, title:"Security Guard - Night Shift", employer:"SafeGuard Solutions", county:"Nairobi", area:"Industrial Area", category:"Security", emoji:"🛡️", pay:900, payType:"night", duration:"Ongoing", posted:"6 hrs ago", verified:true, urgent:false, slots:4, whatsapp:"254756789012", description:"Night security guards needed for a warehouse. 8pm-6am shift. Certificate of Good Conduct required.", requirements:["Certificate of Good Conduct","Physical fitness","Alertness"], status:"active" },
  { id:6, title:"Electrician for Office Rewiring", employer:"BuildRight Contractors", county:"Kiambu", area:"Ruiru", category:"Electric", emoji:"⚡", pay:3500, payType:"job", duration:"2 days", posted:"Yesterday", verified:true, urgent:false, slots:2, whatsapp:"254767890123", description:"Qualified electrician needed for complete office rewiring project. Must have EPRA certification. Tools provided.", requirements:["EPRA certification","Own tools (optional)","Experience 2+ yrs"], status:"active" },
  { id:7, title:"Painter - Interior 2BR", employer:"HomeStyle Interiors", county:"Nairobi", area:"Langata", category:"Painting", emoji:"🖌️", pay:4000, payType:"job", duration:"3 days", posted:"4 hrs ago", verified:false, urgent:true, slots:1, whatsapp:"254778901234", description:"Interior painting for a 2-bedroom apartment. Paint and materials provided. Must have portfolio or references.", requirements:["Portfolio/references","Neat workmanship"], status:"flagged" },
  { id:8, title:"Tuk Tuk Driver - Mombasa", employer:"CoastRide Ltd", county:"Mombasa", area:"Nyali", category:"Driving", emoji:"🚗", pay:1400, payType:"day", duration:"Ongoing", posted:"8 hrs ago", verified:true, urgent:false, slots:3, whatsapp:"254789012345", description:"Tuk tuk drivers needed for tourist and local transport in Nyali. Valid driving license required. Vehicle provided.", requirements:["Valid driving license","Mombasa knowledge","Clean record"], status:"active" },
];

const SAVED_IDS_INIT = [2, 5];

// ─── STYLES ──────────────────────────────────────────────────────────────────

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
:root{
  --green:#16a34a;--green-dark:#15803d;--green-light:#dcfce7;--green-mid:#86efac;
  --wa:#25D366;--wa-dark:#128C7E;
  --yellow:#fbbf24;--yellow-bg:#fffbeb;
  --red:#ef4444;--red-light:#fee2e2;
  --orange:#f97316;--orange-light:#fff7ed;
  --blue:#3b82f6;--blue-light:#eff6ff;
  --gray-50:#f9fafb;--gray-100:#f3f4f6;--gray-200:#e5e7eb;
  --gray-400:#9ca3af;--gray-500:#6b7280;--gray-700:#374151;--gray-900:#111827;
  --white:#ffffff;
  --radius:16px;--radius-sm:10px;--radius-xs:8px;
  --shadow:0 2px 12px rgba(0,0,0,0.08);--shadow-lg:0 8px 32px rgba(0,0,0,0.14);
}
body{font-family:'Plus Jakarta Sans',sans-serif;background:var(--gray-100);color:var(--gray-900);min-height:100vh;-webkit-font-smoothing:antialiased;}
.app{max-width:430px;margin:0 auto;background:var(--gray-100);min-height:100vh;position:relative;padding-bottom:80px;}

/* ── HEADER */
.header{background:var(--green);padding:20px 20px 0;position:sticky;top:0;z-index:100;}
.header-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;}
.logo{font-size:26px;font-weight:900;color:white;letter-spacing:-1px;}
.logo span{color:var(--yellow);}
.header-right{display:flex;align-items:center;gap:10px;}
.location-pill{background:rgba(255,255,255,0.2);color:white;font-size:12px;font-weight:600;padding:5px 10px;border-radius:20px;display:flex;align-items:center;gap:4px;cursor:pointer;}
.notif-btn{background:rgba(255,255,255,0.2);border:none;color:white;width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:16px;}
.search-wrap{background:white;border-radius:12px;display:flex;align-items:center;padding:0 14px;gap:10px;box-shadow:0 2px 8px rgba(0,0,0,0.1);}
.search-icon{color:var(--gray-400);font-size:16px;flex-shrink:0;}
.search-input{border:none;outline:none;flex:1;font-family:inherit;font-size:14px;font-weight:500;color:var(--gray-900);padding:13px 0;background:transparent;}
.search-input::placeholder{color:var(--gray-400);}
.county-select{border:none;outline:none;font-family:inherit;font-size:12px;font-weight:600;color:var(--green);background:var(--green-light);padding:6px 8px;border-radius:8px;cursor:pointer;flex-shrink:0;max-width:90px;}
.cat-scroll{background:var(--green);padding:12px 0 14px;overflow-x:auto;display:flex;gap:8px;padding-left:20px;scrollbar-width:none;}
.cat-scroll::-webkit-scrollbar{display:none;}
.cat-chip{flex-shrink:0;background:rgba(255,255,255,0.18);color:white;font-size:12px;font-weight:600;padding:7px 14px;border-radius:20px;cursor:pointer;border:none;font-family:inherit;transition:all 0.15s;display:flex;align-items:center;gap:5px;white-space:nowrap;}
.cat-chip.active{background:var(--yellow);color:var(--gray-900);}

/* ── BODY */
.body{padding:16px;}
.section-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;}
.section-title{font-size:15px;font-weight:700;color:var(--gray-900);}
.section-count{font-size:12px;color:var(--gray-500);font-weight:500;}

/* ── STATS */
.stats-bar{display:flex;gap:10px;margin-bottom:16px;}
.stat-card{flex:1;background:white;border-radius:var(--radius-sm);padding:12px;text-align:center;box-shadow:var(--shadow);}
.stat-num{font-size:20px;font-weight:800;color:var(--green);}
.stat-label{font-size:10px;color:var(--gray-500);font-weight:600;text-transform:uppercase;letter-spacing:0.3px;}

/* ── URGENT SCROLL */
.urgent-scroll{display:flex;gap:12px;overflow-x:auto;padding-bottom:4px;margin-bottom:20px;scrollbar-width:none;}
.urgent-scroll::-webkit-scrollbar{display:none;}
.urgent-card{flex-shrink:0;width:220px;background:linear-gradient(135deg,#15803d,#16a34a);border-radius:var(--radius);padding:16px;color:white;cursor:pointer;transition:transform 0.15s;}
.urgent-card:active{transform:scale(0.97);}
.uc-emoji{font-size:28px;margin-bottom:8px;}
.uc-title{font-size:14px;font-weight:700;margin-bottom:4px;line-height:1.3;}
.uc-location{font-size:11px;opacity:0.8;margin-bottom:10px;}
.uc-pay{font-size:16px;font-weight:800;margin-bottom:10px;}
.uc-apply{background:rgba(255,255,255,0.2);border:none;color:white;font-size:11px;font-weight:700;font-family:inherit;padding:7px 12px;border-radius:8px;cursor:pointer;display:flex;align-items:center;gap:5px;width:100%;justify-content:center;}

/* ── GIG CARD */
.gig-card{background:white;border-radius:var(--radius);padding:16px;margin-bottom:12px;box-shadow:var(--shadow);cursor:pointer;transition:transform 0.15s,box-shadow 0.15s;position:relative;overflow:hidden;border:1.5px solid transparent;}
.gig-card:active{transform:scale(0.98);box-shadow:none;}
.urgent-tag{position:absolute;top:0;right:0;background:var(--red);color:white;font-size:10px;font-weight:700;padding:4px 10px;border-radius:0 var(--radius) 0 var(--radius);letter-spacing:0.3px;}
.card-top{display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:10px;}
.card-emoji-wrap{width:46px;height:46px;background:var(--green-light);border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:22px;flex-shrink:0;}
.card-meta{display:flex;flex-direction:column;align-items:flex-end;gap:4px;}
.verified-badge{background:var(--green-light);color:var(--green-dark);font-size:10px;font-weight:700;padding:3px 8px;border-radius:20px;}
.posted-time{font-size:11px;color:var(--gray-400);font-weight:500;}
.card-title{font-size:15px;font-weight:700;color:var(--gray-900);margin-bottom:2px;line-height:1.3;}
.card-employer{font-size:12px;color:var(--green);font-weight:600;margin-bottom:4px;}
.card-location{font-size:12px;color:var(--gray-500);margin-bottom:12px;}
.card-footer{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;}
.card-pay{display:flex;align-items:baseline;gap:2px;}
.pay-amount{font-size:17px;font-weight:800;color:var(--gray-900);}
.pay-type{font-size:12px;color:var(--gray-400);font-weight:500;}
.card-details{display:flex;gap:6px;}
.detail-pill{background:var(--gray-100);color:var(--gray-700);font-size:11px;font-weight:600;padding:4px 8px;border-radius:8px;}
.card-actions{display:flex;gap:8px;}
.save-btn{width:40px;height:40px;border-radius:10px;border:1.5px solid var(--gray-200);background:white;display:flex;align-items:center;justify-content:center;font-size:18px;cursor:pointer;flex-shrink:0;transition:all 0.15s;}
.save-btn.saved{background:var(--yellow-bg);border-color:var(--yellow);}
.card-apply-btn{flex:1;background:var(--wa);color:white;border:none;border-radius:10px;padding:11px;font-size:13px;font-weight:700;font-family:inherit;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:7px;transition:background 0.15s;}
.card-apply-btn:active{background:var(--wa-dark);}

/* ── EMPTY */
.empty{text-align:center;padding:48px 24px;color:var(--gray-500);}
.empty-emoji{font-size:48px;margin-bottom:12px;}
.empty-text{font-size:14px;font-weight:500;}

/* ── MODAL */
.modal-overlay{position:fixed;inset:0;background:rgba(0,0,0,0.5);z-index:1000;display:flex;align-items:flex-end;animation:fadeIn 0.2s ease;}
@keyframes fadeIn{from{opacity:0;}to{opacity:1;}}
.modal-sheet{background:white;width:100%;max-width:430px;margin:0 auto;border-radius:24px 24px 0 0;padding:12px 24px 40px;animation:slideUp 0.3s cubic-bezier(0.34,1.56,0.64,1);max-height:90vh;overflow-y:auto;}
@keyframes slideUp{from{transform:translateY(100%);}to{transform:translateY(0);}}
.modal-handle{width:40px;height:4px;background:var(--gray-200);border-radius:2px;margin:0 auto 20px;}
.modal-header{display:flex;align-items:center;gap:14px;margin-bottom:14px;}
.modal-emoji{font-size:36px;width:56px;height:56px;background:var(--green-light);border-radius:14px;display:flex;align-items:center;justify-content:center;flex-shrink:0;}
.modal-title{font-size:16px;font-weight:700;color:var(--gray-900);line-height:1.3;}
.modal-employer{font-size:13px;color:var(--green);font-weight:600;margin-top:2px;}
.modal-pay-badge{background:var(--green-light);color:var(--green-dark);font-size:13px;font-weight:700;padding:8px 14px;border-radius:10px;display:inline-block;margin-bottom:14px;}
.modal-desc{font-size:13px;color:var(--gray-500);line-height:1.6;margin-bottom:14px;}
.modal-reqs{margin-bottom:20px;}
.req-title{font-size:11px;font-weight:700;color:var(--gray-700);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:8px;}
.req-list{display:flex;flex-direction:column;gap:6px;}
.req-item{display:flex;align-items:center;gap:8px;font-size:13px;color:var(--gray-700);}
.req-dot{width:6px;height:6px;background:var(--green);border-radius:50%;flex-shrink:0;}
.modal-field{margin-bottom:14px;}
.field-label{display:block;font-size:12px;font-weight:700;color:var(--gray-700);margin-bottom:6px;text-transform:uppercase;letter-spacing:0.5px;}
.field-input{width:100%;border:1.5px solid var(--gray-200);border-radius:12px;padding:12px 14px;font-size:15px;font-family:inherit;color:var(--gray-900);outline:none;transition:border-color 0.15s;}
.field-input:focus{border-color:var(--green);}
.field-textarea{width:100%;border:1.5px solid var(--gray-200);border-radius:12px;padding:12px 14px;font-size:14px;font-family:inherit;color:var(--gray-900);outline:none;transition:border-color 0.15s;resize:none;min-height:80px;}
.field-textarea:focus{border-color:var(--green);}
.field-select{width:100%;border:1.5px solid var(--gray-200);border-radius:12px;padding:12px 14px;font-size:14px;font-family:inherit;color:var(--gray-900);outline:none;background:white;cursor:pointer;}
.field-select:focus{border-color:var(--green);}
.modal-note{background:var(--gray-50);border:1px solid var(--gray-200);border-radius:10px;padding:10px 12px;font-size:11px;color:var(--gray-500);margin-bottom:20px;display:flex;align-items:flex-start;gap:6px;line-height:1.5;}
.note-lock{font-size:13px;flex-shrink:0;}
.apply-btn{width:100%;background:var(--wa);color:white;border:none;border-radius:14px;padding:15px;font-size:15px;font-weight:700;font-family:inherit;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;transition:background 0.15s;}
.apply-btn:active,.apply-btn:hover{background:var(--wa-dark);}
.apply-btn-disabled{background:var(--gray-200)!important;color:var(--gray-400)!important;cursor:not-allowed;}
.wa-icon{display:flex;align-items:center;}
.sent-state{text-align:center;padding:20px 0;}
.sent-icon{font-size:56px;margin-bottom:12px;}
.sent-title{font-size:20px;font-weight:800;color:var(--gray-900);margin-bottom:8px;}
.sent-desc{font-size:14px;color:var(--gray-500);line-height:1.6;margin-bottom:24px;}
.done-btn{background:var(--green);color:white;border:none;border-radius:14px;padding:14px 40px;font-size:15px;font-weight:700;font-family:inherit;cursor:pointer;}

/* ── BOTTOM NAV */
.bottom-nav{position:fixed;bottom:0;left:50%;transform:translateX(-50%);width:100%;max-width:430px;background:white;border-top:1px solid var(--gray-200);display:flex;z-index:200;padding-bottom:env(safe-area-inset-bottom);}
.nav-item{flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;padding:10px 0 8px;cursor:pointer;border:none;background:transparent;font-family:inherit;}
.nav-icon{font-size:20px;}
.nav-label{font-size:10px;font-weight:600;color:var(--gray-400);}
.nav-item.active .nav-label{color:var(--green);}

/* ── SIMPLE HEADER for inner pages */
.simple-header{background:var(--green);padding:20px;display:flex;align-items:center;gap:14px;position:sticky;top:0;z-index:100;}
.back-btn{background:rgba(255,255,255,0.2);border:none;color:white;width:36px;height:36px;border-radius:50%;display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:18px;flex-shrink:0;}
.page-title{font-size:17px;font-weight:700;color:white;}

/* ── GIG DETAIL */
.gig-detail-hero{background:linear-gradient(135deg,#15803d,#16a34a);padding:24px 20px;color:white;}
.gdh-emoji{font-size:48px;margin-bottom:12px;}
.gdh-title{font-size:20px;font-weight:800;margin-bottom:4px;line-height:1.3;}
.gdh-employer{font-size:14px;opacity:0.85;margin-bottom:6px;}
.gdh-location{font-size:13px;opacity:0.75;margin-bottom:16px;}
.gdh-badges{display:flex;gap:8px;flex-wrap:wrap;}
.gdh-badge{background:rgba(255,255,255,0.2);color:white;font-size:11px;font-weight:600;padding:5px 10px;border-radius:20px;}
.gdh-badge.verified{background:rgba(255,255,255,0.9);color:var(--green-dark);}
.detail-body{padding:20px;}
.detail-section{background:white;border-radius:var(--radius);padding:16px;margin-bottom:12px;box-shadow:var(--shadow);}
.ds-title{font-size:13px;font-weight:700;color:var(--gray-700);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:12px;}
.pay-big{font-size:32px;font-weight:900;color:var(--gray-900);}
.pay-sub{font-size:14px;color:var(--gray-500);font-weight:500;}
.detail-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;}
.dg-item{background:var(--gray-50);border-radius:10px;padding:12px;}
.dg-label{font-size:10px;color:var(--gray-400);font-weight:600;text-transform:uppercase;margin-bottom:4px;}
.dg-value{font-size:13px;font-weight:700;color:var(--gray-900);}
.detail-desc{font-size:14px;color:var(--gray-500);line-height:1.7;}
.detail-apply-bar{background:white;border-top:1px solid var(--gray-200);padding:16px 20px;display:flex;gap:10px;position:sticky;bottom:0;}
.dab-save{width:50px;height:50px;border-radius:12px;border:1.5px solid var(--gray-200);background:white;font-size:22px;cursor:pointer;display:flex;align-items:center;justify-content:center;}
.dab-save.saved{background:var(--yellow-bg);border-color:var(--yellow);}
.dab-apply{flex:1;background:var(--wa);color:white;border:none;border-radius:12px;padding:14px;font-size:15px;font-weight:700;font-family:inherit;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;}

/* ── POST A GIG */
.post-form{padding:20px;}
.form-section{background:white;border-radius:var(--radius);padding:16px;margin-bottom:12px;box-shadow:var(--shadow);}
.form-section-title{font-size:13px;font-weight:700;color:var(--gray-700);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:14px;display:flex;align-items:center;gap:6px;}
.form-row{display:grid;grid-template-columns:1fr 1fr;gap:10px;}
.pay-toggle{display:flex;border:1.5px solid var(--gray-200);border-radius:10px;overflow:hidden;}
.pay-opt{flex:1;padding:10px;border:none;background:transparent;font-family:inherit;font-size:13px;font-weight:600;cursor:pointer;color:var(--gray-500);transition:all 0.15s;}
.pay-opt.active{background:var(--green);color:white;}
.submit-gig-btn{width:100%;background:var(--green);color:white;border:none;border-radius:14px;padding:16px;font-size:16px;font-weight:700;font-family:inherit;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;margin-top:4px;}
.success-banner{background:var(--green-light);border:1.5px solid var(--green-mid);border-radius:var(--radius);padding:20px;text-align:center;margin-bottom:16px;}
.sb-icon{font-size:40px;margin-bottom:8px;}
.sb-title{font-size:16px;font-weight:700;color:var(--green-dark);margin-bottom:4px;}
.sb-sub{font-size:13px;color:var(--green);}

/* ── PROFILE */
.profile-hero{background:var(--green);padding:30px 20px 24px;text-align:center;}
.profile-avatar{width:80px;height:80px;background:var(--yellow);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:36px;margin:0 auto 12px;border:3px solid white;}
.profile-name{font-size:20px;font-weight:800;color:white;margin-bottom:2px;}
.profile-phone{font-size:14px;color:rgba(255,255,255,0.8);}
.profile-body{padding:16px;}
.profile-section{background:white;border-radius:var(--radius);padding:16px;margin-bottom:12px;box-shadow:var(--shadow);}
.ps-title{font-size:13px;font-weight:700;color:var(--gray-700);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:14px;}
.profile-row{display:flex;align-items:center;justify-content:space-between;padding:12px 0;border-bottom:1px solid var(--gray-100);}
.profile-row:last-child{border-bottom:none;}
.pr-label{font-size:14px;font-weight:600;color:var(--gray-900);display:flex;align-items:center;gap:8px;}
.pr-value{font-size:13px;color:var(--gray-500);}
.pr-arrow{color:var(--gray-400);font-size:16px;}
.logout-btn{width:100%;background:var(--red-light);color:var(--red);border:none;border-radius:14px;padding:14px;font-size:15px;font-weight:700;font-family:inherit;cursor:pointer;margin-top:4px;}

/* ── ADMIN */
.admin-header{background:var(--gray-900);padding:20px;position:sticky;top:0;z-index:100;}
.admin-logo{font-size:18px;font-weight:800;color:white;display:flex;align-items:center;gap:8px;}
.admin-badge{background:var(--red);color:white;font-size:10px;font-weight:700;padding:3px 8px;border-radius:20px;}
.admin-body{padding:16px;}
.admin-stats{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:16px;}
.as-card{background:white;border-radius:var(--radius-sm);padding:14px;box-shadow:var(--shadow);}
.as-num{font-size:24px;font-weight:900;}
.as-label{font-size:11px;color:var(--gray-500);font-weight:600;text-transform:uppercase;}
.as-card.red .as-num{color:var(--red);}
.as-card.green .as-num{color:var(--green);}
.as-card.orange .as-num{color:var(--orange);}
.as-card.blue .as-num{color:var(--blue);}
.admin-tabs{display:flex;background:white;border-radius:var(--radius-sm);padding:4px;margin-bottom:16px;box-shadow:var(--shadow);}
.admin-tab{flex:1;padding:9px;border:none;background:transparent;font-family:inherit;font-size:12px;font-weight:600;color:var(--gray-500);cursor:pointer;border-radius:8px;transition:all 0.15s;}
.admin-tab.active{background:var(--gray-900);color:white;}
.admin-gig-card{background:white;border-radius:var(--radius);padding:14px;margin-bottom:10px;box-shadow:var(--shadow);}
.agc-top{display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:8px;}
.agc-title{font-size:14px;font-weight:700;color:var(--gray-900);}
.agc-employer{font-size:12px;color:var(--gray-500);margin-top:2px;}
.status-pill{font-size:10px;font-weight:700;padding:4px 10px;border-radius:20px;}
.status-active{background:var(--green-light);color:var(--green-dark);}
.status-pending{background:var(--orange-light);color:var(--orange);}
.status-flagged{background:var(--red-light);color:var(--red);}
.agc-actions{display:flex;gap:8px;margin-top:10px;}
.agc-btn{flex:1;padding:8px;border-radius:8px;border:none;font-family:inherit;font-size:12px;font-weight:700;cursor:pointer;}
.agc-approve{background:var(--green-light);color:var(--green-dark);}
.agc-reject{background:var(--red-light);color:var(--red);}
.agc-flag{background:var(--orange-light);color:var(--orange);}

/* ── LOGIN / ONBOARDING */
.auth-page{min-height:100vh;background:var(--green);display:flex;flex-direction:column;max-width:430px;margin:0 auto;}
.auth-top{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:40px 30px 20px;}
.auth-logo{font-size:52px;font-weight:900;color:white;letter-spacing:-2px;margin-bottom:4px;}
.auth-logo span{color:var(--yellow);}
.auth-tagline{font-size:15px;color:rgba(255,255,255,0.8);text-align:center;line-height:1.5;}
.auth-emoji-row{display:flex;gap:16px;margin:24px 0;font-size:32px;}
.auth-sheet{background:white;border-radius:28px 28px 0 0;padding:28px 24px 40px;}
.auth-sheet-title{font-size:20px;font-weight:800;color:var(--gray-900);margin-bottom:4px;}
.auth-sheet-sub{font-size:14px;color:var(--gray-500);margin-bottom:24px;line-height:1.5;}
.auth-toggle{display:flex;background:var(--gray-100);border-radius:12px;padding:4px;margin-bottom:20px;}
.auth-toggle-btn{flex:1;padding:10px;border:none;background:transparent;font-family:inherit;font-size:13px;font-weight:700;cursor:pointer;border-radius:9px;color:var(--gray-500);transition:all 0.15s;}
.auth-toggle-btn.active{background:white;color:var(--gray-900);box-shadow:0 2px 8px rgba(0,0,0,0.1);}
.auth-btn{width:100%;background:var(--green);color:white;border:none;border-radius:14px;padding:15px;font-size:16px;font-weight:700;font-family:inherit;cursor:pointer;margin-top:8px;}
.auth-divider{text-align:center;color:var(--gray-400);font-size:13px;margin:16px 0;position:relative;}
.auth-divider::before{content:'';position:absolute;top:50%;left:0;right:0;height:1px;background:var(--gray-200);}
.auth-divider span{background:white;padding:0 12px;position:relative;}
.auth-role-pick{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:20px;}
.role-card{border:2px solid var(--gray-200);border-radius:14px;padding:16px;text-align:center;cursor:pointer;transition:all 0.15s;}
.role-card.active{border-color:var(--green);background:var(--green-light);}
.role-emoji{font-size:28px;margin-bottom:6px;}
.role-label{font-size:13px;font-weight:700;color:var(--gray-900);}
.role-sub{font-size:11px;color:var(--gray-500);margin-top:2px;}
.otp-inputs{display:flex;gap:10px;justify-content:center;margin-bottom:20px;}
.otp-input{width:52px;height:56px;border:2px solid var(--gray-200);border-radius:12px;text-align:center;font-size:22px;font-weight:800;font-family:inherit;outline:none;transition:border-color 0.15s;}
.otp-input:focus{border-color:var(--green);}

/* ── SAVED */
.saved-empty{text-align:center;padding:60px 24px;}
.saved-empty-emoji{font-size:56px;margin-bottom:12px;}
.saved-empty-title{font-size:18px;font-weight:700;color:var(--gray-900);margin-bottom:6px;}
.saved-empty-sub{font-size:14px;color:var(--gray-500);}

/* ── ONBOARDING */
.onboard-page{min-height:100vh;background:var(--gray-100);max-width:430px;margin:0 auto;padding-bottom:100px;}
.onboard-hero{background:linear-gradient(135deg,#15803d,#16a34a);padding:30px 20px;color:white;text-align:center;}
.oh-emoji{font-size:48px;margin-bottom:12px;}
.oh-title{font-size:22px;font-weight:800;margin-bottom:6px;}
.oh-sub{font-size:14px;opacity:0.85;line-height:1.5;}
.onboard-form{padding:16px;}
.onboard-section{background:white;border-radius:var(--radius);padding:16px;margin-bottom:12px;box-shadow:var(--shadow);}
.onboard-section-title{font-size:13px;font-weight:700;color:var(--gray-700);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:14px;}
.skills-grid{display:flex;flex-wrap:wrap;gap:8px;}
.skill-chip{border:1.5px solid var(--gray-200);border-radius:20px;padding:7px 14px;font-size:12px;font-weight:600;cursor:pointer;font-family:inherit;background:white;color:var(--gray-700);transition:all 0.15s;}
.skill-chip.active{background:var(--green);border-color:var(--green);color:white;}
.onboard-submit{width:100%;background:var(--green);color:white;border:none;border-radius:14px;padding:16px;font-size:16px;font-weight:700;font-family:inherit;cursor:pointer;}
`;

// ─── SVG ICONS ───────────────────────────────────────────────────────────────

const WaIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

// ─── WHATSAPP APPLY MODAL ─────────────────────────────────────────────────────

function ApplyModal({ gig, onClose }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [sent, setSent] = useState(false);

  const handleApply = () => {
    if (!name.trim()) return;
    const msg = encodeURIComponent(`Hi! I'm applying for the *${gig.title}* gig on Gigz.\n\n👤 Name: ${name}\n📞 Phone: ${phone || "Will share on chat"}\n\nI'm available and interested. Please let me know next steps. Thank you!`);
    window.open(`https://wa.me/${gig.whatsapp}?text=${msg}`, "_blank");
    setSent(true);
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-sheet">
        <div className="modal-handle" />
        {!sent ? <>
          <div className="modal-header">
            <div className="modal-emoji">{gig.emoji}</div>
            <div>
              <div className="modal-title">{gig.title}</div>
              <div className="modal-employer">{gig.employer}</div>
            </div>
          </div>
          <div className="modal-pay-badge">Ksh {gig.pay.toLocaleString()} / {gig.payType}</div>
          <p className="modal-desc">{gig.description}</p>
          {gig.requirements?.length > 0 && (
            <div className="modal-reqs">
              <div className="req-title">Requirements</div>
              <div className="req-list">
                {gig.requirements.map((r, i) => (
                  <div key={i} className="req-item"><div className="req-dot"/>{r}</div>
                ))}
              </div>
            </div>
          )}
          <div className="modal-field">
            <label className="field-label">Your Name *</label>
            <input className="field-input" placeholder="e.g. Amina Wanjiku" value={name} onChange={e => setName(e.target.value)} />
          </div>
          <div className="modal-field">
            <label className="field-label">Your Phone (optional)</label>
            <input className="field-input" placeholder="07XX XXX XXX" value={phone} onChange={e => setPhone(e.target.value)} type="tel" />
          </div>
          <div className="modal-note">
            <span className="note-lock">🔒</span> Your info is only shared with the employer via WhatsApp. Gigz does not store it.
          </div>
          <button className={`apply-btn${!name.trim() ? " apply-btn-disabled" : ""}`} onClick={handleApply} disabled={!name.trim()}>
            <span className="wa-icon"><WaIcon /></span> Apply via WhatsApp
          </button>
        </> : (
          <div className="sent-state">
            <div className="sent-icon">✅</div>
            <div className="sent-title">WhatsApp Opened!</div>
            <p className="sent-desc">Your message to <strong>{gig.employer}</strong> is ready. Just hit send in WhatsApp!</p>
            <button className="done-btn" onClick={onClose}>Done</button>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── GIG CARD ─────────────────────────────────────────────────────────────────

function GigCard({ gig, onApply, onView, savedIds, toggleSave }) {
  const saved = savedIds.includes(gig.id);
  return (
    <div className="gig-card" onClick={() => onView(gig)}>
      {gig.urgent && <div className="urgent-tag">🔥 Urgent</div>}
      <div className="card-top">
        <div className="card-emoji-wrap">{gig.emoji}</div>
        <div className="card-meta">
          {gig.verified && <span className="verified-badge">✓ Verified</span>}
          <span className="posted-time">{gig.posted}</span>
        </div>
      </div>
      <div className="card-title">{gig.title}</div>
      <div className="card-employer">{gig.employer}</div>
      <div className="card-location">📍 {gig.area}, {gig.county}</div>
      <div className="card-footer">
        <div className="card-pay">
          <span className="pay-amount">Ksh {gig.pay.toLocaleString()}</span>
          <span className="pay-type">/{gig.payType}</span>
        </div>
        <div className="card-details">
          <span className="detail-pill">⏱ {gig.duration}</span>
          <span className="detail-pill">👥 {gig.slots} slot{gig.slots !== 1 ? "s" : ""}</span>
        </div>
      </div>
      <div className="card-actions" onClick={e => e.stopPropagation()}>
        <button className={`save-btn${saved ? " saved" : ""}`} onClick={() => toggleSave(gig.id)}>
          {saved ? "🔖" : "🤍"}
        </button>
        <button className="card-apply-btn" onClick={() => onApply(gig)}>
          <WaIcon /> Apply via WhatsApp
        </button>
      </div>
    </div>
  );
}

// ─── HOME SCREEN ─────────────────────────────────────────────────────────────

function HomeScreen({ onViewGig, onApplyGig, savedIds, toggleSave }) {
  const [cat, setCat] = useState("All");
  const [county, setCounty] = useState("");
  const [search, setSearch] = useState("");

  const filtered = GIGS.filter(g => {
    const matchCat = cat === "All" || g.category === cat;
    const matchCounty = !county || g.county === county;
    const matchSearch = !search || g.title.toLowerCase().includes(search.toLowerCase()) || g.employer.toLowerCase().includes(search.toLowerCase()) || g.area.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchCounty && matchSearch;
  });

  const urgent = filtered.filter(g => g.urgent);

  return (
    <>
      <div className="header">
        <div className="header-top">
          <div className="logo">Gig<span>z</span></div>
          <div className="header-right">
            <div className="location-pill">📍 Nairobi ▾</div>
            <button className="notif-btn">🔔</button>
          </div>
        </div>
        <div className="search-wrap">
          <span className="search-icon">🔍</span>
          <input className="search-input" placeholder="Search gigs, employers..." value={search} onChange={e => setSearch(e.target.value)} />
          <select className="county-select" value={county} onChange={e => setCounty(e.target.value)}>
            <option value="">All Areas</option>
            {COUNTIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div className="cat-scroll">
          {CATEGORIES.map(c => (
            <button key={c.label} className={`cat-chip${cat === c.label ? " active" : ""}`} onClick={() => setCat(c.label)}>
              {c.emoji} {c.label}
            </button>
          ))}
        </div>
      </div>

      <div className="body">
        <div className="stats-bar">
          <div className="stat-card"><div className="stat-num">{GIGS.length}</div><div className="stat-label">Live Gigs</div></div>
          <div className="stat-card"><div className="stat-num">{GIGS.filter(g=>g.verified).length}</div><div className="stat-label">Verified</div></div>
          <div className="stat-card"><div className="stat-num">47</div><div className="stat-label">Hired Today</div></div>
        </div>

        {urgent.length > 0 && !search && (
          <>
            <div className="section-header">
              <div className="section-title">🔥 Urgent Gigs</div>
              <div className="section-count">{urgent.length} available</div>
            </div>
            <div className="urgent-scroll">
              {urgent.map(gig => (
                <div key={gig.id} className="urgent-card" onClick={() => onViewGig(gig)}>
                  <div className="uc-emoji">{gig.emoji}</div>
                  <div className="uc-title">{gig.title}</div>
                  <div className="uc-location">📍 {gig.area}, {gig.county}</div>
                  <div className="uc-pay">Ksh {gig.pay.toLocaleString()}/{gig.payType}</div>
                  <button className="uc-apply" onClick={e => { e.stopPropagation(); onApplyGig(gig); }}>
                    <WaIcon /> Apply Now
                  </button>
                </div>
              ))}
            </div>
          </>
        )}

        <div className="section-header">
          <div className="section-title">{cat === "All" ? "All Gigs" : `${cat} Gigs`}</div>
          <div className="section-count">{filtered.length} found</div>
        </div>

        {filtered.length === 0 ? (
          <div className="empty"><div className="empty-emoji">🔍</div><div className="empty-text">No gigs found. Try a different search.</div></div>
        ) : filtered.map(gig => (
          <GigCard key={gig.id} gig={gig} onApply={onApplyGig} onView={onViewGig} savedIds={savedIds} toggleSave={toggleSave} />
        ))}
      </div>
    </>
  );
}

// ─── BROWSE SCREEN ────────────────────────────────────────────────────────────

function BrowseScreen({ onViewGig, onApplyGig, savedIds, toggleSave }) {
  const [cat, setCat] = useState("All");
  const [county, setCounty] = useState("");
  const [sort, setSort] = useState("newest");

  const filtered = GIGS
    .filter(g => (cat === "All" || g.category === cat) && (!county || g.county === county))
    .sort((a, b) => sort === "pay" ? b.pay - a.pay : 0);

  return (
    <>
      <div style={{ background: "var(--green)", padding: "20px 20px 16px", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
          <div className="logo">Browse Gig<span>z</span></div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <select className="field-select" style={{ flex: 1, padding: "10px 12px", fontSize: 13 }} value={cat} onChange={e => setCat(e.target.value)}>
            {CATEGORIES.map(c => <option key={c.label} value={c.label}>{c.emoji} {c.label}</option>)}
          </select>
          <select className="field-select" style={{ flex: 1, padding: "10px 12px", fontSize: 13 }} value={county} onChange={e => setCounty(e.target.value)}>
            <option value="">All Counties</option>
            {COUNTIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>
      <div className="body">
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: "var(--gray-900)" }}>{filtered.length} gigs</div>
          <select style={{ border: "1.5px solid var(--gray-200)", borderRadius: 8, padding: "6px 10px", fontSize: 12, fontWeight: 600, fontFamily: "inherit", background: "white", outline: "none" }} value={sort} onChange={e => setSort(e.target.value)}>
            <option value="newest">Newest first</option>
            <option value="pay">Highest pay</option>
          </select>
        </div>
        {filtered.map(gig => (
          <GigCard key={gig.id} gig={gig} onApply={onApplyGig} onView={onViewGig} savedIds={savedIds} toggleSave={toggleSave} />
        ))}
      </div>
    </>
  );
}

// ─── SAVED SCREEN ─────────────────────────────────────────────────────────────

function SavedScreen({ onViewGig, onApplyGig, savedIds, toggleSave }) {
  const saved = GIGS.filter(g => savedIds.includes(g.id));
  return (
    <>
      <div className="simple-header">
        <div style={{ flex: 1 }}>
          <div className="logo" style={{ fontSize: 20 }}>Saved Gig<span>z</span></div>
        </div>
        <div style={{ fontSize: 13, color: "rgba(255,255,255,0.8)", fontWeight: 600 }}>{saved.length} saved</div>
      </div>
      <div className="body">
        {saved.length === 0 ? (
          <div className="saved-empty">
            <div className="saved-empty-emoji">🔖</div>
            <div className="saved-empty-title">No saved gigs yet</div>
            <div className="saved-empty-sub">Tap the bookmark icon on any gig to save it for later</div>
          </div>
        ) : saved.map(gig => (
          <GigCard key={gig.id} gig={gig} onApply={onApplyGig} onView={onViewGig} savedIds={savedIds} toggleSave={toggleSave} />
        ))}
      </div>
    </>
  );
}

// ─── GIG DETAIL SCREEN ────────────────────────────────────────────────────────

function GigDetailScreen({ gig, onBack, onApply, savedIds, toggleSave }) {
  const saved = savedIds.includes(gig.id);
  return (
    <div style={{ paddingBottom: 80 }}>
      <div className="simple-header">
        <button className="back-btn" onClick={onBack}>←</button>
        <div className="page-title">Gig Details</div>
      </div>
      <div className="gig-detail-hero">
        <div className="gdh-emoji">{gig.emoji}</div>
        <div className="gdh-title">{gig.title}</div>
        <div className="gdh-employer">{gig.employer}</div>
        <div className="gdh-location">📍 {gig.area}, {gig.county}</div>
        <div className="gdh-badges">
          {gig.verified && <span className="gdh-badge verified">✓ Verified Employer</span>}
          {gig.urgent && <span className="gdh-badge">🔥 Urgent</span>}
          <span className="gdh-badge">⏱ {gig.duration}</span>
          <span className="gdh-badge">👥 {gig.slots} slots</span>
        </div>
      </div>
      <div className="detail-body">
        <div className="detail-section">
          <div className="ds-title">💰 Pay</div>
          <div className="pay-big">Ksh {gig.pay.toLocaleString()}</div>
          <div className="pay-sub">per {gig.payType}</div>
        </div>
        <div className="detail-section">
          <div className="ds-title">📋 About this Gig</div>
          <p className="detail-desc">{gig.description}</p>
        </div>
        {gig.requirements?.length > 0 && (
          <div className="detail-section">
            <div className="ds-title">✅ Requirements</div>
            <div className="req-list">
              {gig.requirements.map((r, i) => (
                <div key={i} className="req-item"><div className="req-dot" />{r}</div>
              ))}
            </div>
          </div>
        )}
        <div className="detail-section">
          <div className="ds-title">ℹ️ Details</div>
          <div className="detail-grid">
            <div className="dg-item"><div className="dg-label">Category</div><div className="dg-value">{gig.category}</div></div>
            <div className="dg-item"><div className="dg-label">Duration</div><div className="dg-value">{gig.duration}</div></div>
            <div className="dg-item"><div className="dg-label">Slots</div><div className="dg-value">{gig.slots} open</div></div>
            <div className="dg-item"><div className="dg-label">Posted</div><div className="dg-value">{gig.posted}</div></div>
          </div>
        </div>
      </div>
      <div className="detail-apply-bar">
        <button className={`dab-save${saved ? " saved" : ""}`} onClick={() => toggleSave(gig.id)}>{saved ? "🔖" : "🤍"}</button>
        <button className="dab-apply" onClick={() => onApply(gig)}><WaIcon /> Apply via WhatsApp</button>
      </div>
    </div>
  );
}

// ─── POST A GIG SCREEN ────────────────────────────────────────────────────────

function PostGigScreen({ onBack }) {
  const [form, setForm] = useState({ title: "", employer: "", phone: "", category: "", county: "", area: "", pay: "", payType: "day", duration: "", slots: "", description: "", requirements: "" });
  const [submitted, setSubmitted] = useState(false);
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = () => {
    if (!form.title || !form.employer || !form.phone || !form.category) return;
    setSubmitted(true);
  };

  if (submitted) return (
    <div className="body" style={{ paddingTop: 20 }}>
      <div className="success-banner">
        <div className="sb-icon">🎉</div>
        <div className="sb-title">Gig Submitted for Review!</div>
        <div className="sb-sub">Our team will review and approve your gig within 2–4 hours.</div>
      </div>
      <button className="submit-gig-btn" onClick={() => { setSubmitted(false); setForm({ title:"",employer:"",phone:"",category:"",county:"",area:"",pay:"",payType:"day",duration:"",slots:"",description:"",requirements:"" }); }}>
        Post Another Gig
      </button>
      <button style={{ width:"100%",background:"white",border:"1.5px solid var(--gray-200)",borderRadius:14,padding:14,fontSize:15,fontWeight:700,fontFamily:"inherit",cursor:"pointer",marginTop:10 }} onClick={onBack}>
        Back to Home
      </button>
    </div>
  );

  return (
    <>
      <div className="simple-header">
        <button className="back-btn" onClick={onBack}>←</button>
        <div className="page-title">Post a Gig</div>
      </div>
      <div className="post-form">
        <div className="form-section">
          <div className="form-section-title">📋 Gig Details</div>
          <div className="modal-field">
            <label className="field-label">Job Title *</label>
            <input className="field-input" placeholder="e.g. Delivery Rider Needed" value={form.title} onChange={e => set("title", e.target.value)} />
          </div>
          <div className="modal-field">
            <label className="field-label">Category *</label>
            <select className="field-select" value={form.category} onChange={e => set("category", e.target.value)}>
              <option value="">Select category</option>
              {CATEGORIES.filter(c => c.label !== "All").map(c => <option key={c.label} value={c.label}>{c.emoji} {c.label}</option>)}
            </select>
          </div>
          <div className="modal-field">
            <label className="field-label">Description</label>
            <textarea className="field-textarea" placeholder="Describe the job, what's needed, what's provided..." value={form.description} onChange={e => set("description", e.target.value)} />
          </div>
          <div className="modal-field">
            <label className="field-label">Requirements (one per line)</label>
            <textarea className="field-textarea" placeholder="e.g. Valid driving licence&#10;Own motorbike&#10;Smartphone" value={form.requirements} onChange={e => set("requirements", e.target.value)} rows={3} />
          </div>
        </div>

        <div className="form-section">
          <div className="form-section-title">💰 Pay & Duration</div>
          <div className="modal-field">
            <label className="field-label">Pay Amount (Ksh) *</label>
            <input className="field-input" placeholder="e.g. 1500" type="number" value={form.pay} onChange={e => set("pay", e.target.value)} />
          </div>
          <div className="modal-field">
            <label className="field-label">Pay Per</label>
            <div className="pay-toggle">
              {["day","night","week","job","hour"].map(t => (
                <button key={t} className={`pay-opt${form.payType === t ? " active" : ""}`} onClick={() => set("payType", t)}>{t}</button>
              ))}
            </div>
          </div>
          <div className="form-row">
            <div className="modal-field">
              <label className="field-label">Duration</label>
              <input className="field-input" placeholder="e.g. 3 days" value={form.duration} onChange={e => set("duration", e.target.value)} />
            </div>
            <div className="modal-field">
              <label className="field-label">Slots Needed</label>
              <input className="field-input" placeholder="e.g. 3" type="number" value={form.slots} onChange={e => set("slots", e.target.value)} />
            </div>
          </div>
        </div>

        <div className="form-section">
          <div className="form-section-title">📍 Location</div>
          <div className="modal-field">
            <label className="field-label">County *</label>
            <select className="field-select" value={form.county} onChange={e => set("county", e.target.value)}>
              <option value="">Select county</option>
              {COUNTIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div className="modal-field">
            <label className="field-label">Area / Neighbourhood</label>
            <input className="field-input" placeholder="e.g. Westlands, Karen, CBD" value={form.area} onChange={e => set("area", e.target.value)} />
          </div>
        </div>

        <div className="form-section">
          <div className="form-section-title">🏢 Employer Info</div>
          <div className="modal-field">
            <label className="field-label">Company / Name *</label>
            <input className="field-input" placeholder="e.g. QuickMart Supermarket" value={form.employer} onChange={e => set("employer", e.target.value)} />
          </div>
          <div className="modal-field">
            <label className="field-label">WhatsApp Number *</label>
            <input className="field-input" placeholder="07XX XXX XXX" type="tel" value={form.phone} onChange={e => set("phone", e.target.value)} />
          </div>
          <div className="modal-note">
            <span className="note-lock">🔒</span> Your number is used so applicants can reach you via WhatsApp. It will be reviewed before being made public.
          </div>
        </div>

        <button className="submit-gig-btn" onClick={handleSubmit} disabled={!form.title || !form.employer || !form.phone || !form.category}>
          Submit Gig for Review 🚀
        </button>
      </div>
    </>
  );
}

// ─── PROFILE SCREEN ───────────────────────────────────────────────────────────

function ProfileScreen({ user, onLogout }) {
  return (
    <>
      <div className="profile-hero">
        <div className="profile-avatar">👤</div>
        <div className="profile-name">{user?.name || "Job Seeker"}</div>
        <div className="profile-phone">{user?.phone || "+254 7XX XXX XXX"}</div>
      </div>
      <div className="profile-body">
        <div className="profile-section">
          <div className="ps-title">My Info</div>
          <div className="profile-row">
            <div className="pr-label">📍 Location</div>
            <div className="pr-value">Nairobi</div>
            <div className="pr-arrow">›</div>
          </div>
          <div className="profile-row">
            <div className="pr-label">💼 Skills</div>
            <div className="pr-value">Not set</div>
            <div className="pr-arrow">›</div>
          </div>
          <div className="profile-row">
            <div className="pr-label">📄 Bio</div>
            <div className="pr-value">Not set</div>
            <div className="pr-arrow">›</div>
          </div>
        </div>
        <div className="profile-section">
          <div className="ps-title">Activity</div>
          <div className="profile-row">
            <div className="pr-label">✅ Applications Sent</div>
            <div className="pr-value">0</div>
          </div>
          <div className="profile-row">
            <div className="pr-label">🔖 Saved Gigs</div>
            <div className="pr-value">2</div>
          </div>
        </div>
        <div className="profile-section">
          <div className="ps-title">Account</div>
          <div className="profile-row">
            <div className="pr-label">🔔 Notifications</div>
            <div className="pr-value">On</div>
            <div className="pr-arrow">›</div>
          </div>
          <div className="profile-row">
            <div className="pr-label">🔒 Privacy</div>
            <div className="pr-value"></div>
            <div className="pr-arrow">›</div>
          </div>
          <div className="profile-row">
            <div className="pr-label">❓ Help & Support</div>
            <div className="pr-value"></div>
            <div className="pr-arrow">›</div>
          </div>
        </div>
        <button className="logout-btn" onClick={onLogout}>Sign Out</button>
      </div>
    </>
  );
}

// ─── ADMIN SCREEN ─────────────────────────────────────────────────────────────

function AdminScreen({ onBack }) {
  const [tab, setTab] = useState("pending");
  const [gigs, setGigs] = useState(GIGS);

  const updateStatus = (id, status) => setGigs(g => g.map(x => x.id === id ? { ...x, status } : x));

  const shown = gigs.filter(g =>
    tab === "pending" ? g.status === "pending" :
    tab === "flagged" ? g.status === "flagged" :
    tab === "active" ? g.status === "active" : true
  );

  const counts = {
    all: gigs.length,
    active: gigs.filter(g => g.status === "active").length,
    pending: gigs.filter(g => g.status === "pending").length,
    flagged: gigs.filter(g => g.status === "flagged").length,
  };

  return (
    <>
      <div className="admin-header">
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <div className="admin-logo">
            <span>⚙️ Gigz Admin</span>
            <span className="admin-badge">MOD</span>
          </div>
          <button onClick={onBack} style={{ background:"rgba(255,255,255,0.1)", border:"none", color:"white", fontSize:12, fontWeight:600, padding:"6px 12px", borderRadius:20, cursor:"pointer", fontFamily:"inherit" }}>Exit</button>
        </div>
      </div>
      <div className="admin-body">
        <div className="admin-stats">
          <div className="as-card blue"><div className="as-num">{counts.all}</div><div className="as-label">Total Gigs</div></div>
          <div className="as-card green"><div className="as-num">{counts.active}</div><div className="as-label">Active</div></div>
          <div className="as-card orange"><div className="as-num">{counts.pending}</div><div className="as-label">Pending</div></div>
          <div className="as-card red"><div className="as-num">{counts.flagged}</div><div className="as-label">Flagged</div></div>
        </div>
        <div className="admin-tabs">
          {["pending","active","flagged","all"].map(t => (
            <button key={t} className={`admin-tab${tab === t ? " active" : ""}`} onClick={() => setTab(t)}>
              {t.charAt(0).toUpperCase() + t.slice(1)} {t !== "all" && `(${counts[t]})`}
            </button>
          ))}
        </div>
        {shown.length === 0 ? (
          <div className="empty"><div className="empty-emoji">✅</div><div className="empty-text">Nothing here to review</div></div>
        ) : shown.map(gig => (
          <div key={gig.id} className="admin-gig-card">
            <div className="agc-top">
              <div>
                <div className="agc-title">{gig.emoji} {gig.title}</div>
                <div className="agc-employer">{gig.employer} • {gig.area}, {gig.county}</div>
              </div>
              <span className={`status-pill status-${gig.status}`}>{gig.status}</span>
            </div>
            <div style={{ fontSize: 12, color: "var(--gray-500)", marginBottom: 4 }}>
              Ksh {gig.pay.toLocaleString()}/{gig.payType} • {gig.duration} • {gig.slots} slots • {gig.posted}
            </div>
            <div style={{ fontSize: 12, color: "var(--gray-500)", lineHeight: 1.5 }}>{gig.description}</div>
            <div className="agc-actions">
              {gig.status !== "active" && <button className="agc-btn agc-approve" onClick={() => updateStatus(gig.id,"active")}>✓ Approve</button>}
              {gig.status !== "flagged" && <button className="agc-btn agc-flag" onClick={() => updateStatus(gig.id,"flagged")}>⚠ Flag</button>}
              {gig.status !== "pending" && <button className="agc-btn agc-reject" onClick={() => updateStatus(gig.id,"pending")}>↩ Pending</button>}
              <button className="agc-btn agc-reject" onClick={() => setGigs(g => g.filter(x => x.id !== gig.id))}>✕ Remove</button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

// ─── ONBOARDING SCREEN ────────────────────────────────────────────────────────

const SKILLS_LIST = ["Delivery","Cleaning","Electrical","Plumbing","Painting","Security","Driving","Catering","Retail","Masonry","Welding","Gardening","Carpentry","IT Support","Tailoring"];

function OnboardingScreen({ onComplete }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name:"", county:"", skills:[], bio:"" });
  const toggle = skill => setForm(f => ({ ...f, skills: f.skills.includes(skill) ? f.skills.filter(s=>s!==skill) : [...f.skills, skill] }));

  return (
    <div className="onboard-page">
      <div className="onboard-hero">
        <div className="oh-emoji">{step === 1 ? "👋" : step === 2 ? "💼" : "🎉"}</div>
        <div className="oh-title">{step === 1 ? "Tell us about you" : step === 2 ? "Your skills" : "You're all set!"}</div>
        <div className="oh-sub">{step === 1 ? "Help employers find the right fit" : step === 2 ? "Select skills you can offer" : "Start browsing gigs now"}</div>
      </div>
      <div className="onboard-form">
        {step === 1 && (
          <div className="onboard-section">
            <div className="onboard-section-title">Basic Info</div>
            <div className="modal-field">
              <label className="field-label">Full Name *</label>
              <input className="field-input" placeholder="e.g. Amina Wanjiku" value={form.name} onChange={e => setForm(f=>({...f,name:e.target.value}))} />
            </div>
            <div className="modal-field">
              <label className="field-label">County</label>
              <select className="field-select" value={form.county} onChange={e => setForm(f=>({...f,county:e.target.value}))}>
                <option value="">Select county</option>
                {COUNTIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="modal-field">
              <label className="field-label">Short Bio</label>
              <textarea className="field-textarea" placeholder="Tell employers a bit about yourself..." value={form.bio} onChange={e => setForm(f=>({...f,bio:e.target.value}))} />
            </div>
            <button className="onboard-submit" onClick={() => setStep(2)} disabled={!form.name}>Next →</button>
          </div>
        )}
        {step === 2 && (
          <div className="onboard-section">
            <div className="onboard-section-title">Select Your Skills</div>
            <div className="skills-grid">
              {SKILLS_LIST.map(s => (
                <button key={s} className={`skill-chip${form.skills.includes(s) ? " active" : ""}`} onClick={() => toggle(s)}>{s}</button>
              ))}
            </div>
            <div style={{display:"flex",gap:10,marginTop:16}}>
              <button style={{flex:1,background:"var(--gray-100)",border:"none",borderRadius:12,padding:14,fontSize:14,fontWeight:700,fontFamily:"inherit",cursor:"pointer"}} onClick={() => setStep(1)}>← Back</button>
              <button className="onboard-submit" style={{flex:2}} onClick={() => onComplete(form)}>Find Gigs 🚀</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── LOGIN SCREEN ─────────────────────────────────────────────────────────────

function LoginScreen({ onLogin, onAdminLogin }) {
  const [mode, setMode] = useState("login"); // login | signup | otp
  const [role, setRole] = useState("seeker");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState(["","","","",""]);
  const [adminPass, setAdminPass] = useState("");
  const [showAdmin, setShowAdmin] = useState(false);

  const handleOtpChange = (i, v) => {
    const next = [...otp]; next[i] = v.slice(-1);
    setOtp(next);
    if (v && i < 4) document.getElementById(`otp-${i+1}`)?.focus();
  };

  const handleSendOtp = () => {
    if (phone.length < 9) return;
    setMode("otp");
  };

  const handleVerifyOtp = () => {
    // In production this would verify with Supabase
    onLogin({ phone, role, name: role === "admin" ? "Admin" : "" });
  };

  const handleAdminLogin = () => {
    if (adminPass === "gigz2025") onAdminLogin();
  };

  return (
    <div className="auth-page">
      <div className="auth-top">
        <div className="auth-logo">Gig<span>z</span></div>
        <div className="auth-tagline">Safe gig jobs for young Kenyans — simple, free, and on WhatsApp</div>
        <div className="auth-emoji-row">🛵 🧹 ⚡ 🍽️ 🛡️</div>
      </div>

      <div className="auth-sheet">
        {mode === "login" || mode === "signup" ? (
          <>
            <div className="auth-sheet-title">{mode === "login" ? "Welcome back 👋" : "Create account"}</div>
            <div className="auth-sheet-sub">{mode === "login" ? "Sign in to find or manage gigs" : "Join thousands of Kenyans finding work"}</div>

            <div className="auth-toggle">
              <button className={`auth-toggle-btn${mode === "login" ? " active" : ""}`} onClick={() => setMode("login")}>Sign In</button>
              <button className={`auth-toggle-btn${mode === "signup" ? " active" : ""}`} onClick={() => setMode("signup")}>Sign Up</button>
            </div>

            {mode === "signup" && (
              <>
                <div style={{ fontSize:13, fontWeight:700, color:"var(--gray-700)", marginBottom:10, textTransform:"uppercase", letterSpacing:"0.5px" }}>I am a...</div>
                <div className="auth-role-pick">
                  <div className={`role-card${role==="seeker"?" active":""}`} onClick={() => setRole("seeker")}>
                    <div className="role-emoji">🔍</div>
                    <div className="role-label">Job Seeker</div>
                    <div className="role-sub">Find gig work</div>
                  </div>
                  <div className={`role-card${role==="employer"?" active":""}`} onClick={() => setRole("employer")}>
                    <div className="role-emoji">🏢</div>
                    <div className="role-label">Employer</div>
                    <div className="role-sub">Post gigs</div>
                  </div>
                </div>
              </>
            )}

            <div className="modal-field">
              <label className="field-label">Phone Number</label>
              <input className="field-input" placeholder="07XX XXX XXX" type="tel" value={phone} onChange={e => setPhone(e.target.value)} style={{ fontSize:16 }} />
            </div>

            <button className="auth-btn" onClick={handleSendOtp} disabled={phone.length < 9} style={{ opacity: phone.length < 9 ? 0.5 : 1 }}>
              {mode === "login" ? "Send OTP Code →" : "Create Account →"}
            </button>

            <div className="auth-divider"><span>or</span></div>
            <button style={{ width:"100%",background:"white",border:"1.5px solid var(--gray-200)",borderRadius:14,padding:13,fontSize:14,fontWeight:600,fontFamily:"inherit",cursor:"pointer",color:"var(--gray-700)" }} onClick={() => setShowAdmin(!showAdmin)}>
              ⚙️ Admin Login
            </button>
            {showAdmin && (
              <div style={{ marginTop:12 }}>
                <input className="field-input" placeholder="Admin password" type="password" value={adminPass} onChange={e => setAdminPass(e.target.value)} style={{ marginBottom:10 }} />
                <button className="auth-btn" style={{ background:"var(--gray-900)" }} onClick={handleAdminLogin}>Access Admin Panel</button>
              </div>
            )}
          </>
        ) : (
          <>
            <div className="auth-sheet-title">Enter OTP code 🔐</div>
            <div className="auth-sheet-sub">We sent a 5-digit code to <strong>{phone}</strong> via SMS</div>
            <div className="otp-inputs">
              {otp.map((v, i) => (
                <input key={i} id={`otp-${i}`} className="otp-input" maxLength={1} value={v} onChange={e => handleOtpChange(i, e.target.value)} inputMode="numeric" />
              ))}
            </div>
            <button className="auth-btn" onClick={handleVerifyOtp}>Verify & Continue →</button>
            <div className="auth-divider"><span>Didn't get it?</span></div>
            <button style={{ width:"100%",background:"transparent",border:"none",color:"var(--green)",fontSize:14,fontWeight:700,fontFamily:"inherit",cursor:"pointer",padding:8 }} onClick={() => setMode("login")}>
              ← Change number
            </button>
          </>
        )}
      </div>
    </div>
  );
}

// ─── ROOT APP ─────────────────────────────────────────────────────────────────

export default function App() {
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [onboarded, setOnboarded] = useState(false);
  const [activeTab, setActiveTab] = useState("home");
  const [activeGig, setActiveGig] = useState(null);   // for apply modal
  const [viewGig, setViewGig] = useState(null);        // for detail page
  const [showPost, setShowPost] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);
  const [savedIds, setSavedIds] = useState(SAVED_IDS_INIT);

  const toggleSave = id => setSavedIds(s => s.includes(id) ? s.filter(x=>x!==id) : [...s, id]);

  const handleLogin = (userData) => {
    setUser(userData);
    if (userData.role === "seeker") setOnboarded(false);
    else setOnboarded(true);
  };

  const handleAdminLogin = () => {
    setIsAdmin(true);
    setShowAdmin(true);
    setUser({ name: "Admin", role: "admin" });
    setOnboarded(true);
  };

  const handleLogout = () => {
    setUser(null); setIsAdmin(false); setOnboarded(false);
    setShowAdmin(false); setActiveTab("home");
  };

  // Not logged in
  if (!user) return (
    <>
      <style>{CSS}</style>
      <LoginScreen onLogin={handleLogin} onAdminLogin={handleAdminLogin} />
    </>
  );

  // Seeker onboarding
  if (user.role === "seeker" && !onboarded) return (
    <>
      <style>{CSS}</style>
      <OnboardingScreen onComplete={(data) => { setUser(u => ({...u,...data})); setOnboarded(true); }} />
    </>
  );

  // Admin panel
  if (showAdmin) return (
    <>
      <style>{CSS}</style>
      <div className="app">
        <AdminScreen onBack={() => { setShowAdmin(false); setUser(null); setIsAdmin(false); setOnboarded(false); }} />
      </div>
    </>
  );

  // Gig detail page
  if (viewGig) return (
    <>
      <style>{CSS}</style>
      <div className="app">
        <GigDetailScreen gig={viewGig} onBack={() => setViewGig(null)} onApply={g => { setViewGig(null); setActiveGig(g); }} savedIds={savedIds} toggleSave={toggleSave} />
        {activeGig && <ApplyModal gig={activeGig} onClose={() => setActiveGig(null)} />}
      </div>
    </>
  );

  // Post a gig
  if (showPost) return (
    <>
      <style>{CSS}</style>
      <div className="app">
        <PostGigScreen onBack={() => setShowPost(false)} />
      </div>
    </>
  );

  const sharedProps = { onViewGig: setViewGig, onApplyGig: setActiveGig, savedIds, toggleSave };

  return (
    <>
      <style>{CSS}</style>
      <div className="app">
        {activeTab === "home"    && <HomeScreen    {...sharedProps} />}
        {activeTab === "browse"  && <BrowseScreen  {...sharedProps} />}
        {activeTab === "saved"   && <SavedScreen   {...sharedProps} />}
        {activeTab === "profile" && <ProfileScreen user={user} onLogout={handleLogout} />}

        <div className="bottom-nav">
          {[
            { id:"home",    icon:"🏠", label:"Home"    },
            { id:"browse",  icon:"💼", label:"Browse"  },
            { id:"post",    icon:"➕", label:"Post Gig" },
            { id:"saved",   icon:"🔖", label:"Saved"   },
            { id:"profile", icon:"👤", label:"Profile"  },
          ].map(tab => (
            <button key={tab.id} className={`nav-item${activeTab === tab.id ? " active" : ""}`}
              onClick={() => tab.id === "post" ? setShowPost(true) : setActiveTab(tab.id)}>
              <span className="nav-icon">{tab.icon}</span>
              <span className="nav-label">{tab.label}</span>
            </button>
          ))}
        </div>

        {activeGig && <ApplyModal gig={activeGig} onClose={() => setActiveGig(null)} />}
      </div>
    </>
  );
}
