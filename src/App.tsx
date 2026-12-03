import { useState } from "react";

type Category = "stays" | "parking";
type Screen = "explore" | "results" | "details" | "review" | "submitted" | "trips" | "profile";
type TripStatus = "pending" | "confirmed" | "completed" | "cancelled";
type Trip = { id: string; category: Category; name: string; location: string; dates: string; detail: string; total: string; status: TripStatus };
type Guest = { name: string; email: string; phone: string; vehicle: string; plate: string };
const demoTrips: Trip[] = [
  { id: "SB–24018", category: "stays", name: "Casa Susegad", location: "Assagao, North Goa", dates: "12–15 Jan", detail: "2 guests · 3 nights", total: "₹32,229", status: "pending" },
  { id: "SB–24012", category: "parking", name: "Baga Beach Secure Lot", location: "Baga, North Goa", dates: "12 Jan · 9:00–18:00", detail: "Car · Standard · 9 hours", total: "₹934", status: "confirmed" },
  { id: "SB–23106", category: "stays", name: "The Palm House", location: "Siolim, North Goa", dates: "18–20 Nov", detail: "2 guests · 2 nights", total: "₹17,334", status: "completed" },
];
const statusLabels: Record<TripStatus, string> = { pending: "Pending host approval", confirmed: "Confirmed", completed: "Completed", cancelled: "Cancelled" };
type IconName =
  | "arrow-left"
  | "arrow-right"
  | "bed"
  | "calendar"
  | "car"
  | "check"
  | "chevron"
  | "clock"
  | "heart"
  | "home"
  | "map"
  | "menu"
  | "minus"
  | "plus"
  | "search"
  | "shield"
  | "star"
  | "user"
  | "x";

const iconPaths: Record<IconName, React.ReactNode> = {
  "arrow-left": <><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></>,
  "arrow-right": <><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></>,
  bed: <><path d="M3 18v-7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7"/><path d="M3 14h18M6 9V6h5a2 2 0 0 1 2 2v1M3 18v2M21 18v2"/></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/></>,
  car: <><path d="m5 17-2-2 2-7a2 2 0 0 1 2-1h10a2 2 0 0 1 2 1l2 7-2 2"/><path d="M5 17h14v3H5zM7 13h.01M17 13h.01M6 7l1-3h10l1 3"/></>,
  check: <path d="m5 12 4 4L19 6"/>,
  chevron: <path d="m9 18 6-6-6-6"/>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/>,
  home: <><path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10M9 20v-6h6v6"/></>,
  map: <><path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3Z"/><path d="M9 3v15M15 6v15"/></>,
  menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
  minus: <path d="M5 12h14"/>,
  plus: <><path d="M12 5v14M5 12h14"/></>,
  search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
  shield: <><path d="M12 22s8-3 8-10V5l-8-3-8 3v7c0 7 8 10 8 10Z"/><path d="m9 12 2 2 4-5"/></>,
  star: <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9Z"/>,
  user: <><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></>,
  x: <><path d="m6 6 12 12M18 6 6 18"/></>,
};

function Icon({ name, size = 20, className = "" }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {iconPaths[name]}
    </svg>
  );
}

const stayListings = [
  { name: "Casa Susegad", place: "Assagao, North Goa", price: "₹8,400", rating: "4.92", detail: "2 guests · 1 bedroom", badge: "Guest favourite" },
  { name: "The Palm House", place: "Siolim, North Goa", price: "₹6,750", rating: "4.86", detail: "4 guests · 2 bedrooms", badge: "Rare find" },
  { name: "Salt & Sun Studio", place: "Anjuna, North Goa", price: "₹4,900", rating: "4.79", detail: "2 guests · Studio", badge: "" },
];

const parkingListings = [
  { name: "Baga Beach Secure Lot", place: "Baga, North Goa", price: "₹80", rating: "4.90", detail: "Covered · CCTV · SUV fit", badge: "Top rated" },
  { name: "Panjim Riverside Parking", place: "Fontainhas, Panjim", price: "₹550", rating: "4.83", detail: "24/7 access · Car fit", badge: "Instant book" },
  { name: "Anjuna Market Parking", place: "Anjuna, North Goa", price: "₹60", rating: "4.74", detail: "Attended · Car fit", badge: "" },
];

function CategoryTabs({ category, onChange }: { category: Category; onChange: (value: Category) => void }) {
  return (
    <div className="category-tabs" role="tablist" aria-label="Booking category">
      <button className={category === "stays" ? "active" : ""} onClick={() => onChange("stays")} role="tab">
        <Icon name="bed" size={18} /> Stays
      </button>
      <button className={category === "parking" ? "active" : ""} onClick={() => onChange("parking")} role="tab">
        <Icon name="car" size={18} /> Parking
      </button>
    </div>
  );
}

function Header({ compact = false, onHome }: { compact?: boolean; onHome: () => void }) {
  return (
    <header className={`topbar ${compact ? "compact" : ""}`}>
      <button className="brand" onClick={onHome} aria-label="Stay and B home">
        <span className="brand-mark">S&B</span>
        <span>Stay&B</span>
      </button>
      <button className="icon-button" aria-label="Open menu"><Icon name="menu" /></button>
    </header>
  );
}

function BottomNav({ screen, navigate }: { screen: Screen; navigate: (s: Screen) => void }) {
  return (
    <nav className="bottom-nav">
      <button className={screen === "explore" ? "active" : ""} onClick={() => navigate("explore")}><Icon name="search" /><span>Explore</span></button>
      <button className={screen === "results" ? "active" : ""} onClick={() => navigate("results")}><Icon name="heart" /><span>Saved</span></button>
      <button className={screen === "trips" ? "active" : ""} aria-current={screen === "trips" ? "page" : undefined} onClick={() => navigate("trips")}><Icon name="calendar" /><span>Trips</span></button>
      <button className={screen === "profile" ? "active" : ""} aria-current={screen === "profile" ? "page" : undefined} onClick={() => navigate("profile")}><Icon name="user" /><span>Profile</span></button>
    </nav>
  );
}

function SearchPanel({ category, onSearch }: { category: Category; onSearch: () => void }) {
  return (
    <div className="search-panel">
      <button className="search-row">
        <span className="search-icon"><Icon name="map" size={19} /></span>
        <span><small>Where</small><strong>{category === "stays" ? "North Goa" : "Baga, Goa"}</strong></span>
        <Icon name="chevron" size={18} />
      </button>
      <div className="split-row">
        <button>
          <small>{category === "stays" ? "Check in" : "Starts"}</small>
          <strong>{category === "stays" ? "12 Jan" : "12 Jan · 9:00"}</strong>
        </button>
        <button>
          <small>{category === "stays" ? "Check out" : "Ends"}</small>
          <strong>{category === "stays" ? "15 Jan" : "12 Jan · 18:00"}</strong>
        </button>
      </div>
      <button className="search-row">
        <span className="search-icon"><Icon name={category === "stays" ? "user" : "car"} size={19} /></span>
        <span><small>{category === "stays" ? "Who's coming" : "Vehicle fit"}</small><strong>{category === "stays" ? "2 guests" : "Car · Standard"}</strong></span>
        <Icon name="chevron" size={18} />
      </button>
      <button className="primary-button" onClick={onSearch}><Icon name="search" size={19} /> Search {category}</button>
    </div>
  );
}

function Explore({ category, setCategory, navigate }: { category: Category; setCategory: (c: Category) => void; navigate: (s: Screen) => void }) {
  return (
    <div className="page with-nav">
      <section className="hero">
        <Header onHome={() => navigate("explore")} />
        <div className="hero-copy">
          <span className="eyebrow">GOA, YOUR WAY</span>
          <h1>Find your place<br />in the sun.</h1>
          <p>Thoughtful stays and easy parking, all in one place.</p>
        </div>
      </section>
      <main className="explore-main">
        <CategoryTabs category={category} onChange={setCategory} />
        <SearchPanel category={category} onSearch={() => navigate("results")} />
        <div className="section-heading">
          <div><span className="eyebrow dark">HANDPICKED FOR YOU</span><h2>{category === "stays" ? "Slow days, good stays" : "Park close, wander far"}</h2></div>
          <button onClick={() => navigate("results")}>See all <Icon name="arrow-right" size={16} /></button>
        </div>
        <button className="feature-card" onClick={() => navigate("details")}>
          <img src="/assagao-villa.png" alt="Casa Susegad, a tropical villa in Assagao" />
          <span className="image-badge">{category === "stays" ? "Guest favourite" : "Near top stays"}</span>
          <span className="heart-button"><Icon name="heart" /></span>
          <span className="feature-details">
            <span><strong>{category === "stays" ? "Casa Susegad" : "Assagao Village Parking"}</strong><small>{category === "stays" ? "Assagao · 1 bedroom" : "Covered · CCTV · Car fit"}</small></span>
            <span className="price"><strong>{category === "stays" ? "₹8,400" : "₹80"}</strong><small> / {category === "stays" ? "night" : "hour"}</small></span>
          </span>
        </button>
      </main>
      <BottomNav screen="explore" navigate={navigate} />
    </div>
  );
}

function MiniSearch({ category }: { category: Category }) {
  return (
    <button className="mini-search">
      <Icon name="search" size={18} />
      <span><strong>{category === "stays" ? "North Goa" : "Baga, Goa"}</strong><small>{category === "stays" ? "12–15 Jan · 2 guests" : "12 Jan · 9:00–18:00 · Car"}</small></span>
      <span className="filter-dot">2</span>
    </button>
  );
}

function Results({ category, setCategory, navigate }: { category: Category; setCategory: (c: Category) => void; navigate: (s: Screen) => void }) {
  const [view, setView] = useState<"list" | "map">("list");
  const listings = category === "stays" ? stayListings : parkingListings;
  return (
    <div className="page with-nav cream-page">
      <Header compact onHome={() => navigate("explore")} />
      <main className="results-main">
        <MiniSearch category={category} />
        <CategoryTabs category={category} onChange={setCategory} />
        <div className="results-meta">
          <div><strong>{category === "stays" ? "24 stays" : "18 parking spots"}</strong><small>Sorted by recommended</small></div>
          <div className="view-toggle">
            <button className={view === "list" ? "active" : ""} onClick={() => setView("list")}>List</button>
            <button className={view === "map" ? "active" : ""} onClick={() => setView("map")}><Icon name="map" size={15} /> Map</button>
          </div>
        </div>
        {view === "map" ? (
          <div className="map-view">
            <div className="map-road road-one" /><div className="map-road road-two" /><div className="map-water">Mandovi River</div>
            <span className="map-label label-one">Assagao</span><span className="map-label label-two">Anjuna</span><span className="map-label label-three">Baga</span>
            {listings.map((item, index) => <button key={item.name} className={`price-pin pin-${index + 1}`} onClick={() => navigate("details")}>{item.price}</button>)}
            <div className="map-preview" onClick={() => navigate("details")}>
              <img src="/assagao-villa.png" alt="" />
              <span><strong>{listings[0].name}</strong><small><Icon name="star" size={12} /> {listings[0].rating} · {listings[0].price}/{category === "stays" ? "night" : "hour"}</small></span>
            </div>
          </div>
        ) : (
          <div className="listing-grid">
            {listings.map((item, index) => (
              <button className="listing-card" key={item.name} onClick={() => navigate("details")}>
                <div className={`listing-image crop-${index}`}><img src="/assagao-villa.png" alt="" />{item.badge && <span className="image-badge">{item.badge}</span>}<span className="heart-button"><Icon name="heart" /></span></div>
                <div className="listing-copy">
                  <span><strong>{item.name}</strong><small>{item.place}</small><small>{item.detail}</small></span>
                  <span className="rating"><Icon name="star" size={13} /> {item.rating}</span>
                  <span className="listing-price"><strong>{item.price}</strong> / {category === "stays" ? "night" : index === 1 ? "day" : "hour"}</span>
                </div>
              </button>
            ))}
          </div>
        )}
      </main>
      <BottomNav screen="results" navigate={navigate} />
    </div>
  );
}

function DetailStat({ icon, title, text }: { icon: IconName; title: string; text: string }) {
  return <div className="detail-stat"><Icon name={icon} /><span><strong>{title}</strong><small>{text}</small></span></div>;
}

function Details({ category, navigate }: { category: Category; navigate: (s: Screen) => void }) {
  const [unavailable, setUnavailable] = useState(false);
  return (
    <div className="page detail-page">
      <div className="detail-image">
        <img src="/assagao-villa.png" alt="Casa Susegad in Assagao" />
        <button className="floating back" onClick={() => navigate("results")} aria-label="Back"><Icon name="arrow-left" /></button>
        <button className="floating save" aria-label="Save"><Icon name="heart" /></button>
        <span className="photo-count">1 / 8</span>
      </div>
      <main className="detail-main">
        <span className="eyebrow dark">{category === "stays" ? "BOUTIQUE VILLA · ASSAGAO" : "SECURE PARKING · BAGA"}</span>
        <div className="detail-title">
          <h1>{category === "stays" ? "Casa Susegad" : "Baga Beach Secure Lot"}</h1>
          <span><Icon name="star" size={15} /> 4.92 <u>86 reviews</u></span>
        </div>
        <p className="lead">{category === "stays" ? "A quiet, sun-washed hideaway tucked between Assagao's old trees and best tables." : "A covered, attended parking space five minutes on foot from Baga Beach."}</p>
        <div className="stat-list">
          {category === "stays" ? <>
            <DetailStat icon="home" title="Entire villa" text="You’ll have the place to yourself" />
            <DetailStat icon="bed" title="Made for slow mornings" text="1 king bed · Private pool" />
            <DetailStat icon="shield" title="Stay with confidence" text="Verified host · Great location" />
          </> : <>
            <DetailStat icon="car" title="Fits cars & SUVs" text="2.2 m height clearance" />
            <DetailStat icon="clock" title="Access when you need it" text="Open 24/7 · Attendant on site" />
            <DetailStat icon="shield" title="Park with confidence" text="CCTV · Covered · Verified host" />
          </>}
        </div>
        <section className="host-note"><span className="host-avatar">AM</span><span><strong>Hosted by Amrita</strong><small>Superhost · 5 years hosting</small></span></section>
        <section className="about"><h2>About this {category === "stays" ? "stay" : "space"}</h2><p>{category === "stays" ? "Doors open to a shaded courtyard, cool pool and the quiet rhythms of village life. Breakfast and housekeeping are included." : "Easy entry from the main road with a wide turning radius. Your booking reserves one dedicated bay."}</p></section>
        <button className="text-link" onClick={() => setUnavailable(true)}>Preview unavailable-slot state</button>
      </main>
      <div className="booking-bar">
        <span><strong>{category === "stays" ? "₹8,400" : "₹80"}</strong> / {category === "stays" ? "night" : "hour"}<small>{category === "stays" ? "12–15 Jan · 2 guests" : "12 Jan · 9:00–18:00"}</small></span>
        <button className="primary-button" onClick={() => navigate("review")}>Request to book</button>
      </div>
      {unavailable && (
        <div className="modal-wrap" role="dialog" aria-modal="true">
          <button className="modal-scrim" onClick={() => setUnavailable(false)} aria-label="Close dialog" />
          <div className="unavailable-card">
            <button className="modal-close" onClick={() => setUnavailable(false)}><Icon name="x" /></button>
            <span className="status-icon warning"><Icon name="calendar" /></span>
            <span className="eyebrow dark">JUST MISSED IT</span>
            <h2>{category === "stays" ? "Those dates are unavailable" : "That time slot is unavailable"}</h2>
            <p>The host has another booking that overlaps. Try a nearby {category === "stays" ? "date" : "time"}.</p>
            <div className="suggestion-row">
              <span><small>Next available</small><strong>{category === "stays" ? "16–19 Jan" : "12 Jan · 19:00–23:00"}</strong></span>
              <Icon name="arrow-right" />
            </div>
            <button className="primary-button" onClick={() => setUnavailable(false)}>Choose new {category === "stays" ? "dates" : "times"}</button>
            <button className="secondary-button" onClick={() => navigate("results")}>See similar {category}</button>
          </div>
        </div>
      )}
    </div>
  );
}

function PriceRow({ label, value, muted = false }: { label: string; value: string; muted?: boolean }) {
  return <div className={`price-row ${muted ? "muted" : ""}`}><span>{label}</span><span>{value}</span></div>;
}

function BookingReview({ category, navigate, submit }: { category: Category; navigate: (s: Screen) => void; submit: () => void }) {
  const stay = category === "stays";
  return (
    <div className="page cream-page review-page">
      <header className="simple-header"><button onClick={() => navigate("details")}><Icon name="arrow-left" /></button><strong>Review request</strong><span /></header>
      <main className="review-main">
        <section className="review-listing">
          <img src="/assagao-villa.png" alt="" />
          <span><small>{stay ? "BOUTIQUE VILLA" : "SECURE PARKING"}</small><strong>{stay ? "Casa Susegad" : "Baga Beach Secure Lot"}</strong><span><Icon name="star" size={12} /> 4.92 · 86 reviews</span></span>
        </section>
        <section className="review-section">
          <div className="section-title"><h2>Your {stay ? "trip" : "parking"}</h2><button>Edit</button></div>
          <div className="trip-grid">
            <span><small>{stay ? "Dates" : "Date"}</small><strong>{stay ? "12–15 Jan 2025" : "12 Jan 2025"}</strong></span>
            <span><small>{stay ? "Guests" : "Time"}</small><strong>{stay ? "2 guests" : "9:00–18:00"}</strong></span>
            {!stay && <span><small>Vehicle</small><strong>Car · Standard</strong></span>}
          </div>
        </section>
        <section className="review-section">
          <div className="section-title"><h2>Price details</h2></div>
          {stay ? <>
            <PriceRow label="₹8,400 × 3 nights" value="₹25,200" />
            <PriceRow label="Cleaning fee" value="₹1,200" />
            <PriceRow label="Stay&B service fee" value="₹2,376" />
            <PriceRow label="Taxes" value="₹3,453" />
          </> : <>
            <PriceRow label="₹80 × 9 hours" value="₹720" />
            <PriceRow label="Stay&B service fee" value="₹72" />
            <PriceRow label="Taxes" value="₹142" />
          </>}
          <div className="total-row"><strong>Total (INR)</strong><strong>{stay ? "₹32,229" : "₹934"}</strong></div>
        </section>
        <section className="approval-note">
          <span className="status-icon"><Icon name="clock" /></span>
          <span><strong>Host approval required</strong><p>You won’t be charged yet. The host has 24 hours to accept your request.</p></span>
        </section>
        <section className="review-section terms">
          <label className="checkbox"><input type="checkbox" defaultChecked /><span><Icon name="check" size={14} /></span><p>I agree to the house rules, cancellation policy, and Stay&B guest terms.</p></label>
        </section>
      </main>
      <div className="review-submit">
        <span><small>Total</small><strong>{stay ? "₹32,229" : "₹934"} INR</strong></span>
        <button className="primary-button" onClick={submit}>Send request</button>
      </div>
    </div>
  );
}

function Submitted({ category, navigate, trip, updateStatus }: { category: Category; navigate: (s: Screen) => void; trip: Trip | undefined; updateStatus: (id: string, status: TripStatus) => void }) {
  const confirmed = trip?.status === "confirmed";
  return (
    <div className="page submitted-page">
      <header className="topbar compact"><button className="brand" onClick={() => navigate("explore")}><span className="brand-mark">S&B</span><span>Stay&B</span></button><button className="icon-button" aria-label="Close and view trips" onClick={() => navigate("trips")}><Icon name="x" /></button></header>
      <main className="submitted-main">
        <span className={`big-status ${confirmed ? "confirmed" : ""}`}><Icon name={confirmed ? "check" : "clock"} size={34} /></span>
        <span className="eyebrow dark">{confirmed ? "YOU’RE ALL SET" : "REQUEST SENT"}</span>
        <h1>{confirmed ? "Booking confirmed" : "Waiting on your host"}</h1>
        <p>{confirmed ? "Amrita has accepted your request. Your booking is confirmed and ready for Goa." : "Amrita has 24 hours to review your request. We’ll let you know as soon as they respond."}</p>
        <div className={`status-banner ${confirmed ? "confirmed" : ""}`}>
          <span><Icon name={confirmed ? "check" : "clock"} /></span>
          <div><small>BOOKING STATUS</small><strong>{confirmed ? "Confirmed" : "Pending host approval"}</strong></div>
        </div>
        <section className="trip-card">
          <img src="/assagao-villa.png" alt="" />
          <div className="trip-card-copy">
            <span><small>{category === "stays" ? "ASSAGAO, NORTH GOA" : "BAGA, NORTH GOA"}</small><strong>{category === "stays" ? "Casa Susegad" : "Baga Beach Secure Lot"}</strong></span>
            <div className="trip-facts">
              <span><Icon name="calendar" /><small>{category === "stays" ? "12–15 Jan" : "12 Jan"}</small></span>
              <span><Icon name={category === "stays" ? "user" : "clock"} /><small>{category === "stays" ? "2 guests" : "9:00–18:00"}</small></span>
            </div>
            <div className="confirmation-code"><span><small>REQUEST ID</small><strong>{trip?.id}</strong></span><span><small>TOTAL</small><strong>{category === "stays" ? "₹32,229" : "₹934"}</strong></span></div>
          </div>
        </section>
        <button className="primary-button full" onClick={() => navigate("trips")}>View my trips <Icon name="arrow-right" size={18} /></button>
        <button className="text-link center" onClick={() => trip && updateStatus(trip.id, confirmed ? "pending" : "confirmed")}>{confirmed ? "Show pending state" : "Preview confirmed state"}</button>
      </main>
    </div>
  );
}

function Sheet({ title, close, children }: { title: string; close: () => void; children: React.ReactNode }) {
  return (
    <div className="modal-wrap" onKeyDown={event => { if (event.key === "Escape") close(); }}>
      <button className="modal-scrim" onClick={close} aria-label="Close dialog" />
      <section className="guest-sheet" role="dialog" aria-modal="true" aria-label={title}>
        <header><h2>{title}</h2><button className="icon-button" onClick={close} aria-label="Close dialog" autoFocus><Icon name="x" /></button></header>
        {children}
      </section>
    </div>
  );
}

function StatusPill({ status }: { status: TripStatus }) {
  return <span className={`trip-status ${status}`}><Icon name={status === "pending" ? "clock" : status === "cancelled" ? "x" : "check"} size={12} />{statusLabels[status]}</span>;
}

function Trips({ trips, updateStatus, navigate }: { trips: Trip[]; updateStatus: (id: string, status: TripStatus) => void; navigate: (s: Screen) => void }) {
  const [tab, setTab] = useState<"upcoming" | "past" | "cancelled">("upcoming");
  const [filter, setFilter] = useState<"all" | Category>("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [cancelling, setCancelling] = useState(false);
  const [showPrices, setShowPrices] = useState(false);
  const selected = trips.find(trip => trip.id === selectedId);
  const visible = trips.filter(trip => (filter === "all" || trip.category === filter) && (tab === "upcoming" ? trip.status === "pending" || trip.status === "confirmed" : tab === "past" ? trip.status === "completed" : trip.status === "cancelled"));
  const close = () => { setSelectedId(null); setCancelling(false); setShowPrices(false); };
  return (
    <div className="page with-nav cream-page">
      <Header compact onHome={() => navigate("explore")} />
      <main className="guest-main">
        <div className="guest-heading"><span className="eyebrow dark">A LITTLE GOA, ALL YOURS</span><h1>Your trips</h1><p>Your stays and parking, together in one place.</p></div>
        <div className="trip-tabs" role="tablist" aria-label="Trip status">
          {(["upcoming", "past", "cancelled"] as const).map(value => <button key={value} role="tab" aria-selected={tab === value} className={tab === value ? "active" : ""} onClick={() => setTab(value)}>{value === "upcoming" ? "Upcoming" : value === "past" ? "Past" : "Cancelled"}</button>)}
        </div>
        <div className="trip-filters" aria-label="Filter trips">
          {(["all", "stays", "parking"] as const).map(value => <button key={value} aria-pressed={filter === value} className={filter === value ? "active" : ""} onClick={() => setFilter(value)}>{value !== "all" && <Icon name={value === "stays" ? "bed" : "car"} size={15} />}{value === "all" ? "All bookings" : value === "stays" ? "Stays" : "Parking"}</button>)}
        </div>
        <div className="trip-bookings">
          {visible.map(trip => (
            <button className="booking-card" key={trip.id} onClick={() => setSelectedId(trip.id)}>
              {trip.category === "stays" ? <div className="booking-photo"><img src="/assagao-villa.png" alt="Goa villa with a private pool" /><span className="booking-category"><Icon name="bed" size={14} /> Stay</span></div> : <div className="parking-card-heading"><span className="parking-symbol">P</span><span>LESS CIRCLING.<br />MORE EXPLORING.</span><Icon name="car" size={44} /></div>}
              <div className="booking-card-body"><StatusPill status={trip.status} /><h2>{trip.name}</h2><p>{trip.location}</p>
                <div className="booking-card-facts"><span><Icon name="calendar" size={16} />{trip.dates}</span><span><Icon name={trip.category === "stays" ? "user" : "car"} size={16} />{trip.detail}</span></div>
                <footer><span><small>Total (INR)</small><strong>{trip.total}</strong></span><span>View booking <Icon name="arrow-right" size={17} /></span></footer>
              </div>
            </button>
          ))}
          {visible.length === 0 && <section className="guest-empty"><span className="status-icon"><Icon name="calendar" size={24} /></span><h2>{tab === "cancelled" ? "No cancelled bookings" : tab === "past" ? "Memories are on their way" : "Your next chapter awaits"}</h2><p>{tab === "cancelled" ? "Any bookings you cancel will appear here." : tab === "past" ? "Your completed stays and parking will appear here." : "Find a place to slow down, or a spot to park and explore."}</p><button className="primary-button" onClick={() => navigate("explore")}>Explore Goa <Icon name="arrow-right" size={16} /></button></section>}
        </div>
        <p className="prototype-caption">Demo itinerary · Dates are illustrative</p>
      </main>
      <BottomNav screen="trips" navigate={navigate} />
      {selected && <Sheet title={cancelling ? "Cancel this booking?" : "Booking details"} close={close}>
        {cancelling ? <>
          <p className="sheet-description">{selected.status === "pending" ? "Your request hasn’t been accepted, so there’s no charge. Amrita will be notified that you’ve withdrawn it." : "For this demo booking, cancellation is free and the full amount will be marked for refund. No real payment is processed."}</p>
          <div className="sheet-summary"><strong>{selected.name}</strong><small>{selected.dates} · {selected.id}</small></div>
          <button className="primary-button full" onClick={() => { updateStatus(selected.id, "cancelled"); setTab("cancelled"); close(); }}>Yes, {selected.status === "pending" ? "withdraw request" : "cancel booking"}</button>
          <button className="secondary-button sheet-full" onClick={() => setCancelling(false)}>Keep my booking</button>
        </> : <>
          <StatusPill status={selected.status} />
          <h3 className="sheet-listing-name">{selected.name}</h3><p className="sheet-description">{selected.location}</p>
          <div className="sheet-summary"><span><Icon name="calendar" size={18} />{selected.dates}</span><span><Icon name={selected.category === "stays" ? "user" : "car"} size={18} />{selected.detail}</span><small>Booking reference · {selected.id}</small></div>
          <div className={`booking-state-note ${selected.status}`}><Icon name={selected.status === "pending" ? "clock" : "shield"} size={20} /><p>{selected.status === "pending" ? "This is a request, not a confirmed booking. Amrita has 24 hours to respond. You haven’t been charged." : selected.status === "confirmed" ? selected.category === "stays" ? "Your stay is confirmed. Check in from 2:00 pm; check out by 11:00 am. Show your booking reference on arrival." : "Your space is reserved. Show your booking reference to the attendant. Fits standard cars and SUVs up to 2.2 m high." : selected.status === "completed" ? "Thanks for exploring with Stay&B. We hope Goa felt a little like home." : "This booking is no longer active. Any refund in this prototype is illustrative only."}</p></div>
          <button className="settings-row price-disclosure" onClick={() => setShowPrices(!showPrices)} aria-expanded={showPrices}><span><strong>{selected.status === "pending" ? "Request total" : "Booking total"}</strong><small>{showPrices ? "Hide price breakdown" : "View price breakdown"}</small></span><strong>{selected.total}</strong></button>
          {showPrices && <div className="sheet-prices">
            {selected.id === "SB–23106" ? <><PriceRow label="₹6,750 × 2 nights" value="₹13,500" /><PriceRow label="Cleaning fee" value="₹800" /><PriceRow label="Service fee" value="₹1,287" /><PriceRow label="Taxes" value="₹1,747" /></> : selected.category === "stays" ? <><PriceRow label="₹8,400 × 3 nights" value="₹25,200" /><PriceRow label="Cleaning fee" value="₹1,200" /><PriceRow label="Service fee" value="₹2,376" /><PriceRow label="Taxes" value="₹3,453" /></> : <><PriceRow label="₹80 × 9 hours" value="₹720" /><PriceRow label="Service fee" value="₹72" /><PriceRow label="Taxes" value="₹142" /></>}
            <div className="total-row"><strong>Total (INR)</strong><strong>{selected.total}</strong></div>
          </div>}
          {(selected.status === "pending" || selected.status === "confirmed") && <button className="secondary-button sheet-full" onClick={() => setCancelling(true)}>{selected.status === "pending" ? "Withdraw request" : "Cancel booking"}</button>}
          <button className="text-link center" onClick={() => { close(); navigate("profile"); }}>Need help? Visit guest support</button>
        </>}
      </Sheet>}
    </div>
  );
}

type ProfilePanel = "personal" | "vehicle" | "notifications" | "help" | "about";
function Profile({ guest, setGuest, notifications, setNotifications, navigate }: { guest: Guest; setGuest: (value: Guest) => void; notifications: boolean[]; setNotifications: (value: boolean[]) => void; navigate: (s: Screen) => void }) {
  const [panel, setPanel] = useState<ProfilePanel | null>(null);
  const [draft, setDraft] = useState(guest);
  const [notice, setNotice] = useState("");
  const [faq, setFaq] = useState<number | null>(0);
  const initials = guest.name.split(" ").filter(Boolean).map(part => part[0]).slice(0, 2).join("").toUpperCase();
  const open = (value: ProfilePanel) => { setDraft(guest); setPanel(value); setNotice(""); };
  const rows: { panel: ProfilePanel; icon: IconName; label: string; description: string }[] = [
    { panel: "personal", icon: "user", label: "Personal information", description: "Your name and contact details" },
    { panel: "vehicle", icon: "car", label: "Vehicle details", description: guest.vehicle + " · " + (guest.plate || "Add registration") },
    { panel: "notifications", icon: "clock", label: "Notifications", description: "Choose what you hear from us" },
    { panel: "help", icon: "shield", label: "Help & support", description: "A little guidance, whenever you need it" },
    { panel: "about", icon: "home", label: "About Stay&B", description: "Good places. Thoughtful journeys." },
  ];
  const faqs = [
    { title: "Is my request a confirmed booking?", text: "Not yet. Pending host approval means the host is reviewing your request. They have 24 hours to accept. Only a booking marked Confirmed is reserved for you." },
    { title: "How do I change or cancel a booking?", text: "Open Trips, select your booking, and choose Withdraw request or Cancel booking. You’ll see the applicable policy before confirming. To change dates or times in this prototype, withdraw the request and start a new search." },
    { title: "What vehicle fits my parking space?", text: "Check the vehicle fit and height clearance in the listing. The Baga demo space fits standard cars and SUVs up to 2.2 m high. Arrive during the hours on your booking." },
    { title: "Are payments and accounts live?", text: "This is a clickable prototype. No payment is collected, no messages are sent, and guest information and booking changes reset when the page reloads." },
  ];
  return (
    <div className="page with-nav cream-page">
      <Header compact onHome={() => navigate("explore")} />
      <main className="guest-main">
        <div className="guest-heading"><span className="eyebrow dark">MAKE YOURSELF AT HOME</span><h1>Your profile</h1><p>A few details for a smoother getaway.</p></div>
        <section className="guest-identity"><span className="guest-avatar">{initials}</span><div><h2>{guest.name}</h2><p>Goa is always a good idea.</p><span className="demo-badge"><Icon name="user" size={12} /> Guest · Demo profile</span></div><button aria-label="Edit personal information" onClick={() => open("personal")}><Icon name="chevron" /></button></section>
        {notice && <div className="profile-notice" role="status"><Icon name="check" size={17} />{notice}</div>}
        <span className="settings-label">YOUR DETAILS & PREFERENCES</span>
        <section className="settings-group">
          {rows.slice(0, 3).map(row => <button key={row.panel} className="settings-row" onClick={() => open(row.panel)}><span className="settings-icon"><Icon name={row.icon} /></span><span><strong>{row.label}</strong><small>{row.description}</small></span><Icon name="chevron" size={17} /></button>)}
        </section>
        <span className="settings-label">HERE TO HELP</span>
        <section className="settings-group">
          {rows.slice(3).map(row => <button key={row.panel} className="settings-row" onClick={() => open(row.panel)}><span className="settings-icon"><Icon name={row.icon} /></span><span><strong>{row.label}</strong><small>{row.description}</small></span><Icon name="chevron" size={17} /></button>)}
        </section>
        <button className="profile-trip-link" onClick={() => navigate("trips")}><span className="status-icon"><Icon name="calendar" /></span><span><strong>A little escape on the horizon?</strong><small>Your stays and parking are waiting here.</small></span><Icon name="arrow-right" size={18} /></button>
        <p className="prototype-caption">Stay&B · Made for a slower kind of Goa.<br />Prototype only · Changes last until you reload.</p>
      </main>
      <BottomNav screen="profile" navigate={navigate} />
      {panel && <Sheet title={{ personal: "Personal information", vehicle: "Vehicle details", notifications: "Notifications", help: "Guest support", about: "A little about Stay&B" }[panel]} close={() => setPanel(null)}>
        {(panel === "personal" || panel === "vehicle") && <form className="profile-form" onSubmit={event => { event.preventDefault(); setGuest(draft); setPanel(null); setNotice(panel === "personal" ? "Personal details updated for this demo." : "Vehicle details updated for this demo."); }}>
          <p className="sheet-description">{panel === "personal" ? "The little details that make a trip feel effortless." : "Help your host know what’s arriving. Always check the listing’s vehicle fit before booking."}</p>
          {panel === "personal" ? <>
            <label>Full name<input required maxLength={60} value={draft.name} onChange={event => setDraft({ ...draft, name: event.target.value })} pattern={".*\\S.*"} autoComplete="name" /></label>
            <label>Email address<input required type="email" value={draft.email} onChange={event => setDraft({ ...draft, email: event.target.value })} autoComplete="email" /></label>
            <label>Phone number<input required type="tel" minLength={10} maxLength={20} value={draft.phone} onChange={event => setDraft({ ...draft, phone: event.target.value })} autoComplete="tel" /></label>
          </> : <>
            <label>Vehicle type<select value={draft.vehicle} onChange={event => setDraft({ ...draft, vehicle: event.target.value })}><option>Car · Standard</option><option>SUV</option><option>Two-wheeler</option></select></label>
            <label>Registration number<input maxLength={15} placeholder="e.g. GA 03 AB 1234" value={draft.plate} onChange={event => setDraft({ ...draft, plate: event.target.value.toUpperCase() })} /></label>
            <p className="field-hint">Optional for this prototype. Changing this won’t alter an existing booking.</p>
          </>}
          <button className="primary-button full" type="submit">Save changes <Icon name="check" size={17} /></button>
          <p className="field-hint">Demo only. Nothing is sent to a server.</p>
        </form>}
        {panel === "notifications" && <><p className="sheet-description">Choose your updates. These switches are illustrative; no notifications will be sent.</p><div className="settings-group">{[{ label: "Booking updates", detail: "Requests, confirmations and cancellations" }, { label: "Trip reminders", detail: "A heads-up before you arrive" }, { label: "A little Goa inspiration", detail: "New places and thoughtful recommendations" }].map((item, index) => <div className="settings-row" key={item.label}><span><strong>{item.label}</strong><small>{item.detail}</small></span><button className={`preference-switch ${notifications[index] ? "on" : ""}`} role="switch" aria-label={item.label} aria-checked={notifications[index]} onClick={() => setNotifications(notifications.map((enabled, i) => i === index ? !enabled : enabled))}><span /></button></div>)}</div><button className="primary-button full" onClick={() => { setPanel(null); setNotice("Notification preferences updated for this demo."); }}>Done</button></>}
        {panel === "help" && <><p className="sheet-description">A few answers to keep your plans simple.</p><div className="faq-list">{faqs.map((item, index) => <section key={item.title}><button onClick={() => setFaq(faq === index ? null : index)} aria-expanded={faq === index}>{item.title}<Icon name={faq === index ? "minus" : "plus"} size={17} /></button>{faq === index && <p>{item.text}</p>}</section>)}</div><button className="primary-button full" onClick={() => { setPanel(null); navigate("trips"); }}>Manage my trips <Icon name="arrow-right" size={17} /></button></>}
        {panel === "about" && <div className="about-stay"><span className="brand-mark">S&B</span><h3>Find your place<br />in the sun.</h3><p>Thoughtful stays and easy parking. We bring the practical and the beautiful together, so you can spend less time planning and more time feeling Goa.</p><div className="booking-state-note"><Icon name="shield" /><p>This is a design prototype, not a live marketplace. No real bookings, payments, identity checks or account services are provided.</p></div><button className="primary-button full" onClick={() => { setPanel(null); navigate("explore"); }}>Explore Goa</button></div>}
      </Sheet>}
    </div>
  );
}

export default function App() {
  const [screen, setScreen] = useState<Screen>("explore");
  const [category, setCategory] = useState<Category>("stays");
  const [trips, setTrips] = useState<Trip[]>(demoTrips);
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [guest, setGuest] = useState<Guest>({ name: "Alex Morgan", email: "alex@example.com", phone: "+91 98765 43210", vehicle: "Car · Standard", plate: "" });
  const [notifications, setNotifications] = useState([true, true, false]);
  const updateStatus = (id: string, status: TripStatus) => setTrips(current => current.map(trip => trip.id === id ? { ...trip, status } : trip));
  const navigate = (next: Screen) => { setScreen(next); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const submit = () => {
    const trip: Trip = { id: `SB–${Date.now().toString().slice(-8)}`, category, name: category === "stays" ? "Casa Susegad" : "Baga Beach Secure Lot", location: category === "stays" ? "Assagao, North Goa" : "Baga, North Goa", dates: category === "stays" ? "12–15 Jan" : "12 Jan · 9:00–18:00", detail: category === "stays" ? "2 guests · 3 nights" : "Car · Standard · 9 hours", total: category === "stays" ? "₹32,229" : "₹934", status: "pending" };
    setTrips(current => [trip, ...current]);
    setSubmittedId(trip.id);
    navigate("submitted");
  };

  return (
    <div className="app-shell">
      {screen === "explore" && <Explore category={category} setCategory={setCategory} navigate={navigate} />}
      {screen === "results" && <Results category={category} setCategory={setCategory} navigate={navigate} />}
      {screen === "details" && <Details category={category} navigate={navigate} />}
      {screen === "review" && <BookingReview category={category} navigate={navigate} submit={submit} />}
      {screen === "submitted" && <Submitted category={category} navigate={navigate} trip={trips.find(trip => trip.id === submittedId)} updateStatus={updateStatus} />}
      {screen === "trips" && <Trips trips={trips} updateStatus={updateStatus} navigate={navigate} />}
      {screen === "profile" && <Profile guest={guest} setGuest={setGuest} notifications={notifications} setNotifications={setNotifications} navigate={navigate} />}
    </div>
  );
}
