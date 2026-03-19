import { useState } from "react";

const posts = [
  { id:1, type:'need', ex:'cash', cat:'Pet Care', title:'Need someone to walk my dog in 20 min', desc:'Golden retriever, super friendly. Just needs a 30 min walk around the block. Stuck in a meeting.', price:18, hood:'Tempe', ago:'2 min ago', exp:'in 2 hrs', name:'Priya K.', av:'PK', avc:'#FF6B6B,#FF8E53', rating:4.9, jobs:12, urgent:true },
  { id:2, type:'offer', ex:'free', cat:'Plants', title:'Fresh curry leaf cuttings — free to take', desc:'My curry leaf plant is overflowing. Happy to share with anyone who wants them. Come pick up anytime today.', price:null, hood:'Scottsdale', ago:'14 min ago', exp:'in 3 days', name:'Anita M.', av:'AM', avc:'#4ECDC4,#44B89A', rating:5.0, jobs:8, urgent:false },
  { id:3, type:'offer', ex:'cash', cat:'Tutoring', title:'Math tutor available — Calc 1 & 2, Stats', desc:'ASU junior, 4.0 GPA in math. Can meet at any Tempe library or coffee shop. Flexible schedule.', price:15, hood:'Tempe', ago:'31 min ago', exp:'in 3 days', name:'Dev R.', av:'DR', avc:'#56C596,#4ECDC4', rating:4.8, jobs:24, urgent:false },
  { id:4, type:'need', ex:'cash', cat:'Home & Repairs', title:'Ceiling fan stopped — need an electrician', desc:"Fan not spinning, lights still work. Don't want to pay $200 to a company. Anyone who knows electricals?", price:40, hood:'Chandler', ago:'45 min ago', exp:'in 6 hrs', name:'Marcus T.', av:'MT', avc:'#FFD93D,#FF9A3C', rating:4.7, jobs:3, urgent:false },
  { id:5, type:'need', ex:'cash', cat:'Errands', title:'Deliver cookies to my friend in Scottsdale', desc:'Made birthday cookies. Need someone to pick up from Tempe and drop off — about 12 miles total.', price:22, hood:'Tempe → Scottsdale', ago:'1 hr ago', exp:'in 4 hrs', name:'Sofia L.', av:'SL', avc:'#C77DFF,#9B5DE5', rating:4.9, jobs:7, urgent:false },
  { id:6, type:'offer', ex:'cash', cat:'Lessons', title:'Guitar lessons — beginners welcome', desc:'Been playing 8 years, acoustic or electric. First lesson just $10 to see if we vibe.', price:10, hood:'Scottsdale', ago:'2 hrs ago', exp:'in 3 days', name:'Jake W.', av:'JW', avc:'#4D96FF,#4361EE', rating:4.6, jobs:19, urgent:false },
  { id:7, type:'need', ex:'cash', cat:'Cleaning', title:'Help me unpack after a trip — 2 hrs max', desc:'Just got back, boxes everywhere. Need someone to help unpack and organize. Straightforward work.', price:30, hood:'Tempe', ago:'3 hrs ago', exp:'in 6 hrs', name:'Riya S.', av:'RS', avc:'#FF6B6B,#C77DFF', rating:4.8, jobs:5, urgent:false },
];

const cats = ['All','Pet Care','Errands','Tutoring','Home & Repairs','Lessons','Plants','Cleaning'];
const catIcons = {'All':'◈','Pet Care':'🐾','Errands':'📦','Tutoring':'📐','Home & Repairs':'🔧','Lessons':'🎸','Plants':'🌿','Cleaning':'✨'};

function Avatar({ initials, gradient, size = 38 }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      background: `linear-gradient(135deg, ${gradient})`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: size * 0.32, fontWeight: 800, color: 'white', flexShrink: 0,
    }}>{initials}</div>
  );
}

function PostCard({ post, onTap }) {
  const [hovered, setHovered] = useState(false);
  const isFree = post.ex === 'free';
  const isNeed = post.type === 'need';
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onTap(post)}
      style={{
        background: 'white', borderRadius: 18, padding: '16px 18px',
        marginBottom: 10, cursor: 'pointer',
        transform: hovered ? 'scale(0.985)' : 'scale(1)',
        transition: 'all 0.15s',
        boxShadow: '0 2px 16px rgba(0,0,0,0.06)',
        borderTop: post.urgent ? '3px solid #E24B4A' : '1px solid #f0f0f0',
        border: post.urgent ? undefined : '1px solid #f0f0f0',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <Avatar initials={post.av} gradient={post.avc} size={38} />
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#1A1A2E' }}>{post.name}</div>
            <div style={{ fontSize: 11, color: '#999' }}>★ {post.rating} · {post.jobs} done</div>
          </div>
        </div>
        {isFree
          ? <div style={{ background: '#E1F5EE', color: '#085041', fontSize: 11, fontWeight: 800, padding: '4px 10px', borderRadius: 12 }}>FREE</div>
          : <div style={{ background: isNeed ? '#FCEBEB' : '#EAF3DE', color: isNeed ? '#A32D2D' : '#3B6D11', fontSize: 14, fontWeight: 800, padding: '4px 12px', borderRadius: 12 }}>${post.price}</div>
        }
      </div>
      <div style={{ fontSize: 9, fontWeight: 800, letterSpacing: '0.8px', textTransform: 'uppercase', color: isNeed ? '#E24B4A' : '#3B6D11', marginBottom: 4 }}>
        {isNeed ? 'NEEDS' : 'OFFERS'} · {post.cat}{post.urgent ? ' · 🔥 URGENT' : ''}
      </div>
      <div style={{ fontSize: 15, fontWeight: 800, color: '#1A1A2E', lineHeight: 1.3, marginBottom: 5, letterSpacing: '-0.3px' }}>{post.title}</div>
      <div style={{ fontSize: 12, color: '#666', lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{post.desc}</div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10, paddingTop: 10, borderTop: '1px solid #f5f5f5' }}>
        <span style={{ fontSize: 11, color: '#999' }}>📍 {post.hood} · {post.ago}</span>
        <span style={{ fontSize: 11, color: '#bbb' }}>Expires {post.exp}</span>
      </div>
    </div>
  );
}

function PostDetail({ post, onClose }) {
  const [sent, setSent] = useState(false);
  const isFree = post.ex === 'free';
  const isNeed = post.type === 'need';
  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', zIndex: 100, backdropFilter: 'blur(4px)' }}>
      <div onClick={e => e.stopPropagation()} style={{ background: 'white', borderRadius: '24px 24px 0 0', width: '100%', maxWidth: 480, padding: '24px 22px 40px', animation: 'slideUp 0.25s ease' }}>
        <div style={{ width: 36, height: 3, background: '#eee', borderRadius: 2, margin: '0 auto 20px' }} />
        <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 16 }}>
          <Avatar initials={post.av} gradient={post.avc} size={50} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 16, fontWeight: 800, color: '#1A1A2E' }}>{post.name}</div>
            <div style={{ fontSize: 12, color: '#999' }}>★ {post.rating} · {post.jobs} completed</div>
          </div>
          {isFree
            ? <div style={{ background: '#E1F5EE', color: '#085041', fontWeight: 800, padding: '8px 14px', borderRadius: 14, fontSize: 12 }}>FREE</div>
            : <div style={{ background: isNeed ? '#FCEBEB' : '#EAF3DE', color: isNeed ? '#A32D2D' : '#3B6D11', fontSize: 22, fontWeight: 900, padding: '8px 16px', borderRadius: 14 }}>${post.price}</div>
          }
        </div>
        <div style={{ fontSize: 9, fontWeight: 800, letterSpacing: '1px', textTransform: 'uppercase', color: isNeed ? '#E24B4A' : '#3B6D11', marginBottom: 6 }}>{isNeed ? 'NEEDS HELP WITH' : 'OFFERING'} · {post.cat}</div>
        <div style={{ fontSize: 19, fontWeight: 800, color: '#1A1A2E', letterSpacing: '-0.5px', lineHeight: 1.3, marginBottom: 10 }}>{post.title}</div>
        <div style={{ fontSize: 13, color: '#555', lineHeight: 1.7, marginBottom: 18 }}>{post.desc}</div>
        <div style={{ background: '#f8f8f8', borderRadius: 12, padding: '12px 16px', display: 'flex', justifyContent: 'space-around', marginBottom: 20 }}>
          {[['LOCATION', `📍 ${post.hood}`], ['POSTED', post.ago], ['EXPIRES', post.exp]].map(([l, v], i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 9, color: '#999', letterSpacing: '0.5px', fontWeight: 700, marginBottom: 2 }}>{l}</div>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#333' }}>{v}</div>
            </div>
          ))}
        </div>
        {sent
          ? <div style={{ background: '#1D9E75', borderRadius: 14, padding: 18, textAlign: 'center', color: 'white', fontWeight: 700, fontSize: 14 }}>✓ Message sent! Waiting for response.</div>
          : <button onClick={() => setSent(true)} style={{ width: '100%', background: '#E24B4A', color: 'white', border: 'none', borderRadius: 14, padding: 18, fontSize: 15, fontWeight: 800, cursor: 'pointer' }}>
              {isNeed ? "I'll do this →" : "I'm interested →"}
            </button>
        }
        <div style={{ textAlign: 'center', marginTop: 12 }}>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 12, color: '#999' }}>← Back to feed</button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [filterType, setFilterType] = useState('all');
  const [filterCat, setFilterCat] = useState('All');
  const [activeTab, setActiveTab] = useState('feed');
  const [selectedPost, setSelectedPost] = useState(null);

  const filtered = posts.filter(p =>
    (filterType === 'all' || p.type === filterType) &&
    (filterCat === 'All' || p.cat === filterCat)
  );

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700;800;900&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'DM Sans', sans-serif; }
        body { background: #F2F2F7; }
        @keyframes slideUp { from { transform: translateY(100%); } to { transform: translateY(0); } }
        ::-webkit-scrollbar { display: none; }
      `}</style>

      <div style={{ maxWidth: 480, margin: '0 auto', minHeight: '100vh', background: '#F2F2F7', position: 'relative' }}>
        <div style={{ background: 'white', padding: '16px 16px 0', position: 'sticky', top: 0, zIndex: 10, borderBottom: '1px solid #f0f0f0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <div>
              <div style={{ fontSize: 22, fontWeight: 900, color: '#1A1A2E', letterSpacing: '-1px' }}>errnd<span style={{ color: '#E24B4A' }}>.</span></div>
              <div style={{ fontSize: 11, color: '#999', marginTop: -2 }}>📍 Tempe, AZ</div>
            </div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: '#f5f5f5', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, cursor: 'pointer', border: '1px solid #eee' }}>🔔</div>
              <Avatar initials="RK" gradient="#C77DFF,#9B5DE5" size={36} />
            </div>
          </div>
          <div style={{ display: 'flex', gap: 6, marginBottom: 10 }}>
            {['all','need','offer'].map(f => (
              <button key={f} onClick={() => setFilterType(f)} style={{
                padding: '5px 14px', borderRadius: 20, border: 'none', cursor: 'pointer',
                background: filterType === f ? '#1A1A2E' : '#f5f5f5',
                color: filterType === f ? 'white' : '#666',
                fontSize: 12, fontWeight: 700, transition: 'all 0.15s'
              }}>
                {f === 'all' ? 'All' : f === 'need' ? 'Needs' : 'Offers'}
              </button>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 6, overflowX: 'auto', paddingBottom: 12 }}>
            {cats.map(c => (
              <button key={c} onClick={() => setFilterCat(c)} style={{
                flexShrink: 0, padding: '5px 12px', borderRadius: 20, border: 'none', cursor: 'pointer',
                background: filterCat === c ? '#E24B4A' : '#f5f5f5',
                color: filterCat === c ? 'white' : '#555',
                fontSize: 11, fontWeight: 700, transition: 'all 0.15s'
              }}>
                {catIcons[c]} {c}
              </button>
            ))}
          </div>
        </div>

        <div style={{ padding: '14px 12px 120px' }}>
          <div style={{ background: '#1A1A2E', borderRadius: 16, padding: '14px 20px', marginBottom: 14, display: 'flex', justifyContent: 'space-around', alignItems: 'center' }}>
            {[['white', filtered.length, 'OPEN POSTS'],['#5DCAA5', 23, 'NEARBY'],['#EF9F27', '4.8★', 'AVG RATING']].map(([color, val, label], i) => (
              <div key={i} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 20, fontWeight: 900, color }}>{val}</div>
                <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.5px', fontWeight: 700 }}>{label}</div>
              </div>
            ))}
          </div>
          {filtered.length === 0
            ? <div style={{ textAlign: 'center', padding: '60px 20px', color: '#999' }}>
                <div style={{ fontSize: 36, marginBottom: 12 }}>🌵</div>
                <div style={{ fontSize: 15, fontWeight: 700 }}>Nothing here yet</div>
                <div style={{ fontSize: 12, marginTop: 4 }}>Be the first to post!</div>
              </div>
            : filtered.map(p => <PostCard key={p.id} post={p} onTap={setSelectedPost} />)
          }
        </div>

        <button style={{
          position: 'fixed', bottom: 72, left: '50%', transform: 'translateX(-50%)',
          background: '#E24B4A', color: 'white', border: 'none', borderRadius: 26,
          padding: '13px 26px', fontSize: 14, fontWeight: 800, cursor: 'pointer',
          boxShadow: '0 8px 28px rgba(226,75,74,0.4)', whiteSpace: 'nowrap', zIndex: 20
        }}>
          + Post an Errnd
        </button>

        <div style={{
          position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)',
          width: '100%', maxWidth: 480, background: 'white', borderTop: '1px solid #f0f0f0',
          display: 'flex', justifyContent: 'space-around', padding: '10px 0 20px', zIndex: 20
        }}>
          {[['feed','⊞','Feed'],['explore','◎','Explore'],['messages','◻','Messages'],['profile','◯','Profile']].map(([id, icon, label]) => (
            <button key={id} onClick={() => setActiveTab(id)} style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3,
              background: 'none', border: 'none', cursor: 'pointer',
              color: activeTab === id ? '#E24B4A' : '#bbb', transition: 'color 0.15s'
            }}>
              <span style={{ fontSize: 20 }}>{icon}</span>
              <span style={{ fontSize: 10, fontWeight: 700 }}>{label}</span>
            </button>
          ))}
        </div>

        {selectedPost && <PostDetail post={selectedPost} onClose={() => setSelectedPost(null)} />}
      </div>
    </>
  );
}