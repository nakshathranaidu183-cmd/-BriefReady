import { Link, useParams } from "react-router-dom";
import { ArrowRight, ArrowUpRight, ShoppingBag, Star, Menu, Mail, BriefcaseBusiness } from "lucide-react";

const designs = {
    restaurant: {
        name: "THE GOLDEN TABLE",
        subtitle: "A Taste Worth Remembering",
        description:
            "Experience exceptional food, carefully selected ingredients and unforgettable dining.",
        background: "#241711",
        accent: "#D9A15B",
        text: "#FFF5E9",
        sections: ["Our Story", "Signature Menu", "Reservations"],
        button: "Explore Our Menu",
    },

    "e-commerce": {
        name: "MODERN GOODS",
        subtitle: "Designed for Everyday Living.",
        description:
            "Discover thoughtfully designed essentials that bring simplicity and style into your everyday life.",
        background: "#F5F1EA",
        accent: "#222222",
        text: "#222222",
        sections: ["New Arrivals", "Best Sellers", "Our Collection"],
        button: "Shop Collection",
    },

    portfolio: {
        name: "Alex Morgan.",
        subtitle: "Creative Developer & Designer",
        description:
            "I transform ideas into meaningful digital experiences through design, creativity and technology.",
        background: "#171B2D",
        accent: "#A78BFA",
        text: "#FFFFFF",
        sections: ["About Me", "Selected Work", "Contact"],
        button: "Explore My Work",
    },

        business: {
        name: "NEXORA",
        subtitle: "Building Tomorrow, Today.",
        description:
            "We help businesses grow through innovative digital solutions, strategic thinking and technology.",
        background: "#10243D",
        accent: "#38BDF8",
        text: "#FFFFFF",
        sections: ["Our Services", "About Us", "Contact"],
        button: "Discover Our Services",
    },

   education: {
    name: "EDUVISTA",
    subtitle: "Learn Today. Lead Tomorrow.",
    description: "An engaging online learning platform featuring courses, instructors and student resources.",
    background: "#123B78",
    accent: "#4F8FF7",
    text: "#FFFFFF",
},

    healthcare: {
    name: "VITALCARE",
    subtitle: "Your Health, Our Priority.",
    description: "A modern healthcare website showcasing medical services, doctors and patient information.",
    background: "#134E4A",
    accent: "#0F766E",
    text: "#FFFFFF",
},

"real-estate": {
    name: "HAVEN PROPERTIES",
    subtitle: "Find Your Space. Find Your Haven.",
    description: "A premium property discovery website featuring residential and commercial listings.",
    background: "#174D3C",
    accent: "#D8C3A5",
    text: "#FFFFFF",
},

travel: {
    name: "WANDERLUST",
    subtitle: "Collect Moments. Discover The World.",
    description: "An inspiring travel website featuring destinations, holiday packages and travel experiences.",
    background: "#075985",
    accent: "#FF8066",
    text: "#FFFFFF",
},

fitness: {
    name: "FITFORGE",
    subtitle: "Train Hard. Stay Relentless.",
    description: "A bold fitness website featuring workout programmes, expert trainers and membership information.",
    background: "#101010",
    accent: "#C6FF00",
    text: "#FFFFFF",
},

events: {
    name: "EVERAFTER",
    subtitle: "Moments Worth Remembering.",
    description: "An elegant event planning website featuring celebrations, event services and galleries.",
    background: "#49232F",
    accent: "#B97883",
    text: "#FFFFFF",
},

photography: {
    name: "LENS & LIGHT",
    subtitle: "Stories Through Light.",
    description: "A minimalist photography portfolio showcasing creative collections, visual stories and photography services.",
    background: "#080808",
    accent: "#888888",
    text: "#FFFFFF",
},

"non-profit": {
    name: "HOPE FOUNDATION",
    subtitle: "Building a Better Tomorrow, Together.",
    description: "A community-focused non-profit website featuring social causes, campaigns, volunteering and donations.",
    background: "#294735",
    accent: "#E88745",
    text: "#FFFFFF",
},

};

function RestaurantWebsite() {
    const foodImages = [
        "https://images.unsplash.com/photo-1546549032-9571cd6b27df?w=700",
        "https://images.unsplash.com/photo-1547592180-85f173990554?w=700",
        "https://images.unsplash.com/photo-1565720490528-48e5be3d6a1f?w=700&auto=format&fit=crop&q=80"
    ];

    return (
        <div className="min-h-screen bg-[#F8F3EA] text-[#302116]">

            {/* Restaurant Navigation */}
            <nav className="flex items-center justify-between px-6 py-6 lg:px-20">
                <div>
                    <h2 className="font-serif text-2xl font-bold tracking-wider">
                        THE GOLDEN TABLE
                    </h2>
                    <p className="text-[9px] tracking-[0.4em] text-[#A47742]">
                        FINE DINING EXPERIENCE
                    </p>
                </div>

                <div className="hidden items-center gap-9 text-sm md:flex">
                    <a href="#story">Our Story</a>
                    <a href="#menu">Our Menu</a>
                    <a href="#gallery">Gallery</a>
                    <a href="#contact">Contact</a>
                </div>

                <a
                    href="#reservation"
                    className="bg-[#8C542D] px-5 py-3 text-xs font-bold text-white"
                >
                    BOOK A TABLE
                </a>
            </nav>

            {/* Hero */}
            <section
                className="relative flex min-h-[650px] items-center bg-cover bg-center px-6 lg:px-20"
                style={{
                    backgroundImage:
                        "linear-gradient(90deg, rgba(20,12,7,.88), rgba(20,12,7,.25)), url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1800')",
                }}
            >
                <div className="max-w-2xl text-white">
                    <p className="mb-6 text-xs font-bold uppercase tracking-[0.4em] text-[#E4B77B]">
                        Welcome to The Golden Table
                    </p>

                    <h1 className="font-serif text-5xl leading-tight sm:text-7xl">
                        Where Every Meal
                        <br />
                        Becomes a Memory.
                    </h1>

                    <p className="mt-7 max-w-lg text-sm leading-8 text-white/75">
                        Discover thoughtfully prepared dishes, beautiful
                        surroundings and unforgettable dining experiences.
                    </p>

                    <div className="mt-9 flex flex-wrap gap-4">
                        <a
                            href="#menu"
                            className="bg-[#B77B42] px-7 py-4 text-sm font-bold text-white"
                        >
                            EXPLORE OUR MENU
                        </a>

                        <a
                            href="#story"
                            className="border border-white/60 px-7 py-4 text-sm font-bold"
                        >
                            OUR STORY
                        </a>
                    </div>
                </div>
            </section>

            {/* Introduction */}
            <section
                id="story"
                className="grid items-center gap-12 px-6 py-24 lg:grid-cols-2 lg:px-24"
            >
                <div>
                    <p className="text-xs font-bold tracking-[0.35em] text-[#A47742]">
                        A LITTLE ABOUT US
                    </p>

                    <h2 className="mt-5 font-serif text-4xl leading-tight sm:text-5xl">
                        More Than Food.
                        <br />
                        It's an Experience.
                    </h2>

                    <p className="mt-7 text-sm leading-8 text-[#77675B]">
                        At The Golden Table, we believe great food brings
                        people together. Our chefs combine fresh ingredients,
                        creativity and passion to create dishes worth
                        remembering.
                    </p>

                    <a
                        href="#menu"
                        className="mt-8 inline-block border-b-2 border-[#A47742] pb-2 text-sm font-bold"
                    >
                        DISCOVER OUR STORY →
                    </a>
                </div>

                <img
                    src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1000"
                    alt="Elegant restaurant dining"
                    className="h-[420px] w-full object-cover"
                />
            </section>

            {/* Menu */}
            <section id="menu" className="bg-[#EFE6D9] px-6 py-24 lg:px-20">
                <div className="mb-14 text-center">
                    <p className="text-xs font-bold tracking-[0.35em] text-[#A47742]">
                        FROM OUR KITCHEN
                    </p>

                    <h2 className="mt-4 font-serif text-4xl sm:text-5xl">
                        Our Signature Dishes
                    </h2>

                    <p className="mt-4 text-sm text-[#77675B]">
                        A selection of favourites crafted with care.
                    </p>
                </div>

                <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-3">
                    {foodImages.map((image, index) => {
                        const dishes = [
                            ["Creamy Italian Pasta", "₹450"],
                            ["Fresh Garden Salad", "₹320"],
                            ["Chef's Special Platter", "₹580"],
                        ];

                        return (
                            <div key={image} className="bg-[#F8F3EA]">
                                <img
                                    src={image}
                                    alt={dishes[index][0]}
                                    className="h-64 w-full object-cover"
                                />

                                <div className="flex items-center justify-between p-6">
                                    <h3 className="font-serif text-lg font-bold">
                                        {dishes[index][0]}
                                    </h3>

                                    <span className="text-sm font-bold text-[#A47742]">
                                        {dishes[index][1]}
                                    </span>
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className="mt-12 text-center">
                    <button className="border border-[#8C542D] px-8 py-4 text-xs font-bold tracking-widest">
                        VIEW FULL MENU
                    </button>
                </div>
            </section>

            {/* Gallery */}
            <section id="gallery" className="px-6 py-24 lg:px-20">
                <div className="mb-12 text-center">
                    <p className="text-xs font-bold tracking-[0.35em] text-[#A47742]">
                        THE ATMOSPHERE
                    </p>

                    <h2 className="mt-4 font-serif text-4xl">
                        A Place to Enjoy
                    </h2>
                </div>

                <div className="grid h-[500px] grid-cols-2 gap-4 md:grid-cols-3">
                    <img
                        src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=700"
                        className="h-full w-full object-cover"
                        alt="Restaurant interior"
                    />

                    <img
                        src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=700"
                        className="h-full w-full object-cover"
                        alt="Restaurant dining"
                    />

                    <img
                        src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=700"
                        className="col-span-2 h-full w-full object-cover md:col-span-1"
                        alt="Fine dining"
                    />
                </div>
            </section>

            {/* Reservation */}
            <section
                id="reservation"
                className="bg-[#302116] px-6 py-24 text-center text-white"
            >
                <p className="text-xs font-bold tracking-[0.35em] text-[#D9A15B]">
                    YOUR TABLE IS WAITING
                </p>

                <h2 className="mt-5 font-serif text-4xl sm:text-5xl">
                    Make Your Evening Special.
                </h2>

                <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/65">
                    Join us for an unforgettable dining experience.
                    Reserve your table and let us take care of the rest.
                </p>

                <button className="mt-9 bg-[#B77B42] px-9 py-4 text-sm font-bold">
                    RESERVE YOUR TABLE
                </button>
            </section>

            {/* Footer */}
            <footer
                id="contact"
                className="bg-[#21170F] px-6 py-12 text-center text-white"
            >
                <h2 className="font-serif text-2xl tracking-widest">
                    THE GOLDEN TABLE
                </h2>

                <p className="mt-4 text-sm text-white/60">
                    Fine dining · Fresh ingredients · Beautiful moments
                </p>

                <p className="mt-8 text-xs text-white/40">
                    © 2026 The Golden Table. All rights reserved.
                </p>
            </footer>
        </div>
    );
}

function EcommerceWebsite() {
    const categories = [
        {
            name: "Home & Living",
            image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800",
        },
        {
            name: "Fashion",
            image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800",
        },
        {
            name: "Accessories",
            image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800",
        },
    ];

    const products = [
        {
            name: "Minimal Ceramic Vase",
            price: "₹1,299",
            oldPrice: "₹1,699",
            image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=800",
            label: "BESTSELLER",
        },
        {
            name: "Classic Everyday Watch",
            price: "₹2,499",
            oldPrice: "₹3,199",
            image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800",
            label: "NEW",
        },
        {
            name: "Premium Leather Bag",
            price: "₹3,499",
            oldPrice: "₹4,299",
            image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800",
            label: "POPULAR",
        },
        {
            name: "Modern Table Lamp",
            price: "₹1,899",
            oldPrice: "₹2,299",
            image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800",
            label: "NEW",
        },
    ];

    return (
        <div className="min-h-screen bg-[#FAF9F6] text-[#242424]">

            {/* Announcement Bar */}
            <div className="bg-[#252525] px-4 py-3 text-center text-xs tracking-widest text-white">
                FREE SHIPPING ON ORDERS ABOVE ₹2,000
            </div>

            {/* Navigation */}
            <nav className="flex items-center justify-between border-b border-gray-200 px-6 py-6 lg:px-16">
                <h1 className="text-2xl font-black tracking-[0.18em]">
                    MODERN GOODS<span className="text-[#B28B63]">.</span>
                </h1>

                <div className="hidden items-center gap-9 text-sm md:flex">
                    <a href="#home" className="hover:text-[#B28B63]">Home</a>
                    <a href="#categories" className="hover:text-[#B28B63]">Categories</a>
                    <a href="#products" className="hover:text-[#B28B63]">Shop</a>
                    <a href="#about" className="hover:text-[#B28B63]">Our Story</a>
                </div>

                <div className="flex items-center gap-5 text-sm">
                    <span className="hidden sm:block">Search</span>
                    <span>♡</span>
                    <span className="font-bold">Bag (0)</span>
                </div>
            </nav>

            {/* Hero */}
            <section
                id="home"
                className="relative flex min-h-[570px] items-center bg-cover bg-center px-6 lg:px-20"
                style={{
                    backgroundImage:
                        "linear-gradient(90deg, rgba(0,0,0,.65), rgba(0,0,0,.05)), url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1800')",
                }}
            >
                <div className="max-w-xl text-white">
                    <p className="text-xs font-semibold tracking-[0.35em]">
                        THE NEW COLLECTION
                    </p>

                    <h2 className="mt-6 text-5xl font-light leading-tight sm:text-7xl">
                        Simple Things.
                        <br />
                        Beautiful Living.
                    </h2>

                    <p className="mt-6 max-w-md text-sm leading-7 text-white/80">
                        Discover thoughtfully selected products that bring
                        beauty, comfort and simplicity into your everyday life.
                    </p>

                    <a
                        href="#products"
                        className="mt-9 inline-block bg-white px-9 py-4 text-xs font-bold tracking-widest text-black transition hover:bg-[#B28B63] hover:text-white"
                    >
                        SHOP THE COLLECTION →
                    </a>
                </div>
            </section>

            {/* Categories */}
            <section id="categories" className="px-6 py-24 lg:px-16">
                <div className="mb-12 text-center">
                    <p className="text-xs font-bold tracking-[0.3em] text-[#A18463]">
                        EXPLORE OUR WORLD
                    </p>

                    <h2 className="mt-4 text-4xl font-light">
                        Shop By Category
                    </h2>

                    <p className="mt-4 text-sm text-gray-500">
                        Find something special for every part of your life.
                    </p>
                </div>

                <div className="grid gap-6 md:grid-cols-3">
                    {categories.map((category) => (
                        <a
                            href="#products"
                            key={category.name}
                            className="group relative h-[380px] overflow-hidden"
                        >
                            <img
                                src={category.image}
                                alt={category.name}
                                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                            />

                            <div className="absolute inset-0 bg-black/20 transition group-hover:bg-black/40" />

                            <div className="absolute bottom-8 left-8 text-white">
                                <h3 className="text-3xl font-light">
                                    {category.name}
                                </h3>
                                <p className="mt-3 text-xs tracking-widest">
                                    EXPLORE COLLECTION →
                                </p>
                            </div>
                        </a>
                    ))}
                </div>
            </section>

            {/* New Arrivals */}
            <section id="products" className="bg-[#F0EEE9] px-6 py-24 lg:px-16">
                <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
                    <div>
                        <p className="text-xs font-bold tracking-[0.3em] text-[#A18463]">
                            JUST ARRIVED
                        </p>

                        <h2 className="mt-4 text-4xl font-light">
                            New Arrivals
                        </h2>

                        <p className="mt-3 text-sm text-gray-500">
                            Our latest favourites, selected for you.
                        </p>
                    </div>

                    <a href="#products" className="border-b border-black pb-2 text-xs font-bold tracking-widest">
                        VIEW ALL PRODUCTS →
                    </a>
                </div>

                <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
                    {products.map((product) => (
                        <div key={product.name} className="group">
                            <div className="relative h-[310px] overflow-hidden bg-white">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                />

                                <span className="absolute left-4 top-4 bg-white px-3 py-2 text-[9px] font-bold tracking-widest">
                                    {product.label}
                                </span>

                                <button className="absolute bottom-0 left-0 w-full translate-y-full bg-[#252525] py-4 text-xs font-bold tracking-widest text-white transition group-hover:translate-y-0">
                                    QUICK ADD +
                                </button>
                            </div>

                            <div className="mt-5 flex items-start justify-between gap-3">
                                <div>
                                    <h3 className="text-sm font-medium">
                                        {product.name}
                                    </h3>

                                    <div className="mt-2 flex gap-3 text-sm">
                                        <span className="font-bold">
                                            {product.price}
                                        </span>

                                        <span className="text-gray-400 line-through">
                                            {product.oldPrice}
                                        </span>
                                    </div>
                                </div>

                                <span className="text-sm text-[#B28B63]">
                                    ★★★★★
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Promotional Banner */}
            <section className="grid md:grid-cols-2">
                <div className="flex flex-col justify-center bg-[#D9D1C4] px-8 py-20 lg:px-20">
                    <p className="text-xs font-bold tracking-[0.3em]">
                        A LITTLE SOMETHING SPECIAL
                    </p>

                    <h2 className="mt-6 text-4xl font-light leading-tight sm:text-5xl">
                        Make Room for
                        <br />
                        Better Living.
                    </h2>

                    <p className="mt-6 max-w-md text-sm leading-7 text-gray-700">
                        Thoughtful designs, timeless essentials and
                        everyday pieces made to be loved.
                    </p>

                    <a
                        href="#products"
                        className="mt-8 inline-block w-fit border-b border-black pb-2 text-xs font-bold tracking-widest"
                    >
                        DISCOVER MORE →
                    </a>
                </div>

                <img
                    src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200"
                    alt="Modern home interior"
                    className="h-[420px] w-full object-cover md:h-full"
                />
            </section>

            {/* Customer Reviews */}
            <section className="px-6 py-24 text-center lg:px-20">
                <p className="text-xs font-bold tracking-[0.3em] text-[#A18463]">
                    KIND WORDS
                </p>

                <h2 className="mt-4 text-4xl font-light">
                    Loved by Our Customers
                </h2>

                <div className="mt-14 grid gap-8 md:grid-cols-3">
                    {[
                        ["Beautiful quality and thoughtful packaging.", "Aarav M."],
                        ["Everything feels simple, elegant and well made.", "Priya S."],
                        ["My favourite place to discover everyday essentials.", "Riya K."],
                    ].map(([review, customer]) => (
                        <div key={customer} className="border border-gray-200 px-7 py-10">
                            <p className="text-xl tracking-widest text-[#B28B63]">
                                ★★★★★
                            </p>

                            <p className="mt-6 text-sm leading-7 text-gray-600">
                                "{review}"
                            </p>

                            <p className="mt-6 text-xs font-bold tracking-widest">
                                {customer}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Newsletter */}
            <section className="bg-[#252525] px-6 py-20 text-center text-white">
                <p className="text-xs font-bold tracking-[0.3em] text-[#C6A47E]">
                    STAY IN THE LOOP
                </p>

                <h2 className="mt-5 text-4xl font-light">
                    Something Good Is Coming.
                </h2>

                <p className="mt-5 text-sm text-white/60">
                    Sign up for new arrivals, inspiration and exclusive offers.
                </p>

                <form
                    className="mx-auto mt-9 flex max-w-lg flex-col gap-3 sm:flex-row"
                    onSubmit={(event) => event.preventDefault()}
                >
                    <input
                        type="email"
                        placeholder="Enter your email address"
                        className="min-w-0 flex-1 bg-white px-5 py-4 text-sm text-black outline-none"
                    />

                    <button className="bg-[#B28B63] px-8 py-4 text-xs font-bold tracking-widest">
                        SUBSCRIBE
                    </button>
                </form>
            </section>

            {/* Footer */}
            <footer className="bg-[#191919] px-6 py-14 text-white lg:px-16">
                <div className="grid gap-12 md:grid-cols-4">
                    <div className="md:col-span-2">
                        <h2 className="text-2xl font-black tracking-[0.18em]">
                            MODERN GOODS.
                        </h2>

                        <p className="mt-5 max-w-sm text-sm leading-7 text-white/50">
                            Thoughtfully selected essentials for a more
                            beautiful everyday life.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-xs font-bold tracking-widest">
                            EXPLORE
                        </h3>

                        <div className="mt-6 space-y-4 text-sm text-white/60">
                            <p><a href="#home">Home</a></p>
                            <p><a href="#categories">Categories</a></p>
                            <p><a href="#products">Shop</a></p>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-xs font-bold tracking-widest">
                            CUSTOMER CARE
                        </h3>

                        <div className="mt-6 space-y-4 text-sm text-white/60">
                            <p>Shipping & Returns</p>
                            <p>FAQs</p>
                            <p>Contact Us</p>
                        </div>
                    </div>
                </div>

                <div className="mt-14 border-t border-white/10 pt-7 text-center text-xs text-white/40">
                    © 2026 MODERN GOODS. All rights reserved.
                </div>
            </footer>
        </div>
    );
}

function PortfolioWebsite() {
    const projects = [
        {
            number: "01",
            name: "FORMA Studio",
            category: "Brand Identity · Web Design",
            image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1000",
        },
        {
            number: "02",
            name: "MONO Magazine",
            category: "Editorial · Art Direction",
            image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=1000",
        },
        {
            number: "03",
            name: "Beyond Spaces",
            category: "Creative Direction · UI Design",
            image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1000",
        },
    ];

    const skills = [
        "UI / UX DESIGN",
        "BRAND IDENTITY",
        "WEB DEVELOPMENT",
        "CREATIVE DIRECTION",
        "PROTOTYPING",
        "VISUAL DESIGN",
    ];

    return (
        <div className="min-h-screen bg-[#F4F2EC] text-[#171717]">

            {/* Navigation */}
            <nav className="flex items-center justify-between border-b border-black/10 px-6 py-6 lg:px-16">
                <a href="#home" className="text-xl font-black tracking-tight">
                    ALEX<span className="text-[#3155E7]">.</span>
                </a>

                <div className="hidden items-center gap-9 text-xs font-bold tracking-widest md:flex">
                    <a href="#about" className="hover:text-[#3155E7]">ABOUT</a>
                    <a href="#work" className="hover:text-[#3155E7]">WORK</a>
                    <a href="#skills" className="hover:text-[#3155E7]">EXPERTISE</a>
                    <a href="#contact" className="hover:text-[#3155E7]">CONTACT</a>
                </div>

                <a
                    href="#contact"
                    className="bg-[#3155E7] px-5 py-3 text-xs font-bold tracking-wider text-white transition hover:bg-black"
                >
                    LET'S TALK ↗
                </a>
            </nav>

            {/* Hero */}
            <section
                id="home"
                className="grid min-h-[650px] items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:px-16"
            >
                <div>
                    <div className="mb-8 flex items-center gap-3">
                        <span className="h-2 w-2 rounded-full bg-[#3155E7]"></span>
                        <p className="text-xs font-bold tracking-[0.25em]">
                            AVAILABLE FOR SELECT PROJECTS
                        </p>
                    </div>

                    <h1 className="text-6xl font-black leading-[0.95] tracking-tight sm:text-8xl">
                        DESIGNING
                        <br />
                        IDEAS
                        <br />
                        INTO
                        <br />
                        <span className="text-[#3155E7]">REALITY.</span>
                    </h1>

                    <p className="mt-9 max-w-md text-base leading-8 text-gray-600">
                        Hey, I'm Alex Morgan — a creative designer and
                        developer building meaningful digital experiences
                        through design, technology and imagination.
                    </p>

                    <div className="mt-9 flex flex-wrap gap-4">
                        <a
                            href="#work"
                            className="bg-[#171717] px-8 py-4 text-xs font-bold tracking-widest text-white hover:bg-[#3155E7]"
                        >
                            EXPLORE MY WORK ↗
                        </a>

                        <a
                            href="#about"
                            className="border border-black/30 px-8 py-4 text-xs font-bold tracking-widest hover:border-[#3155E7] hover:text-[#3155E7]"
                        >
                            ABOUT ME
                        </a>
                    </div>
                </div>

                <div className="relative">
                    <div className="absolute -right-3 -top-5 z-10 flex h-28 w-28 items-center justify-center rounded-full bg-[#3155E7] text-center text-xs font-bold leading-5 text-white">
                        CREATIVE
                        <br />
                        THINKER
                        <br />
                        ✳ 2026
                    </div>

                    <img
                        src="https://images.unsplash.com/photo-1531058020387-3be344556be6?w=1200"
                        alt="Creative workspace"
                        className="h-[480px] w-full object-cover"
                    />

                    <div className="absolute bottom-0 left-0 bg-[#F4F2EC] px-6 py-5">
                        <p className="text-xs font-bold tracking-widest">
                            BASED IN LONDON
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                            Working worldwide · Remote friendly
                        </p>
                    </div>
                </div>
            </section>

            {/* About */}
            <section
                id="about"
                className="bg-[#3155E7] px-6 py-24 text-white lg:px-16"
            >
                <div className="grid gap-12 lg:grid-cols-2">
                    <div>
                        <p className="text-xs font-bold tracking-[0.3em] text-white/70">
                            01 / ABOUT ME
                        </p>

                        <h2 className="mt-7 text-5xl font-black leading-tight sm:text-6xl">
                            Curious by nature.
                            <br />
                            Creative by design.
                        </h2>
                    </div>

                    <div className="flex flex-col justify-center">
                        <p className="text-lg leading-9 text-white/85">
                            I believe great digital experiences begin with
                            curiosity. I enjoy transforming complex ideas
                            into simple, beautiful and useful experiences.
                        </p>

                        <p className="mt-6 text-sm leading-8 text-white/70">
                            From understanding a problem to creating the
                            final interface, I bring together creativity,
                            thoughtful design and technical skills to
                            build things that make a difference.
                        </p>

                        <a
                            href="#contact"
                            className="mt-8 w-fit border-b border-white pb-2 text-xs font-bold tracking-widest"
                        >
                            LET'S CREATE SOMETHING →
                        </a>
                    </div>
                </div>

                <div className="mt-20 grid grid-cols-2 gap-8 border-t border-white/25 pt-10 md:grid-cols-4">
                    {[
                        ["05+", "YEARS EXPERIENCE"],
                        ["32", "PROJECTS COMPLETED"],
                        ["18", "HAPPY CLIENTS"],
                        ["08", "DESIGN AWARDS"],
                    ].map(([number, label]) => (
                        <div key={label}>
                            <h3 className="text-4xl font-black sm:text-5xl">
                                {number}
                            </h3>
                            <p className="mt-3 text-[10px] font-bold tracking-widest text-white/70">
                                {label}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Projects */}
            <section id="work" className="px-6 py-24 lg:px-16">
                <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
                    <div>
                        <p className="text-xs font-bold tracking-[0.3em] text-[#3155E7]">
                            02 / SELECTED WORK
                        </p>

                        <h2 className="mt-5 text-5xl font-black tracking-tight sm:text-6xl">
                            Things I've
                            <br />
                            <span className="text-[#3155E7]">Created.</span>
                        </h2>
                    </div>

                    <p className="max-w-xs text-sm leading-7 text-gray-500">
                        A selection of projects exploring design,
                        technology, storytelling and visual creativity.
                    </p>
                </div>

                <div className="grid gap-12 md:grid-cols-2">
                    {projects.map((project, index) => (
                        <div
                            key={project.number}
                            className={index === 0 ? "md:col-span-2" : ""}
                        >
                            <div className="group relative overflow-hidden bg-gray-200">
                                <img
                                    src={project.image}
                                    alt={project.name}
                                    className={`w-full object-cover transition duration-700 group-hover:scale-105 ${
                                        index === 0 ? "h-[480px]" : "h-[330px]"
                                    }`}
                                />

                                <span className="absolute left-5 top-5 bg-[#3155E7] px-4 py-2 text-xs font-bold text-white">
                                    PROJECT {project.number}
                                </span>
                            </div>

                            <div className="mt-5 flex items-start justify-between gap-4">
                                <div>
                                    <h3 className="text-2xl font-black">
                                        {project.name}
                                    </h3>

                                    <p className="mt-2 text-xs tracking-wide text-gray-500">
                                        {project.category}
                                    </p>
                                </div>

                                <span className="text-2xl text-[#3155E7]">
                                    ↗
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Expertise */}
            <section
                id="skills"
                className="bg-[#E7E5DE] px-6 py-24 lg:px-16"
            >
                <p className="text-xs font-bold tracking-[0.3em] text-[#3155E7]">
                    03 / WHAT I DO
                </p>

                <h2 className="mt-5 text-5xl font-black sm:text-6xl">
                    My Expertise.
                </h2>

                <p className="mt-5 max-w-lg text-sm leading-7 text-gray-600">
                    A combination of creative thinking and technical
                    knowledge to take ideas from concept to reality.
                </p>

                <div className="mt-14 border-t border-black/20">
                    {skills.map((skill, index) => (
                        <div
                            key={skill}
                            className="flex items-center justify-between border-b border-black/20 py-7 transition hover:px-4 hover:text-[#3155E7]"
                        >
                            <div className="flex items-center gap-8">
                                <span className="text-xs text-gray-400">
                                    0{index + 1}
                                </span>

                                <h3 className="text-xl font-bold sm:text-3xl">
                                    {skill}
                                </h3>
                            </div>

                            <span className="text-xl">↗</span>
                        </div>
                    ))}
                </div>
            </section>

            {/* Experience */}
            <section className="px-6 py-24 lg:px-16">
                <p className="text-xs font-bold tracking-[0.3em] text-[#3155E7]">
                    04 / MY JOURNEY
                </p>

                <h2 className="mt-5 text-5xl font-black">
                    Experience.
                </h2>

                <div className="mt-14 grid gap-10 md:grid-cols-3">
                    {[
                        ["2024 — PRESENT", "Senior Designer", "Creative Studio"],
                        ["2022 — 2024", "UI/UX Designer", "Digital Agency"],
                        ["2020 — 2022", "Junior Developer", "Design Collective"],
                    ].map(([year, role, company]) => (
                        <div key={role} className="border-t-2 border-[#3155E7] pt-6">
                            <p className="text-xs font-bold tracking-widest text-gray-400">
                                {year}
                            </p>

                            <h3 className="mt-5 text-2xl font-black">
                                {role}
                            </h3>

                            <p className="mt-2 text-sm text-gray-500">
                                {company}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Contact */}
            <section
                id="contact"
                className="bg-[#171717] px-6 py-28 text-white lg:px-16"
            >
                <p className="text-xs font-bold tracking-[0.3em] text-[#8FA4FF]">
                    05 / HAVE A PROJECT IN MIND?
                </p>

                <h2 className="mt-7 max-w-4xl text-5xl font-black leading-tight sm:text-7xl">
                    LET'S MAKE
                    <br />
                    SOMETHING
                    <br />
                    <span className="text-[#8FA4FF]">MATTER.</span>
                </h2>

                <p className="mt-8 max-w-md text-sm leading-7 text-white/60">
                    Have an idea, a project or just want to connect?
                    I'd love to hear from you. Let's create something
                    meaningful together.
                </p>

                <button
    type="button"
    className="mt-10 inline-flex items-center gap-4 bg-[#3155E7] px-9 py-5 text-xs font-bold tracking-widest text-white transition hover:bg-white hover:text-black"
>
    GET IN TOUCH ↗
</button>

                <div className="mt-24 flex flex-wrap items-center justify-between gap-6 border-t border-white/20 pt-8">
                    <h3 className="text-xl font-black">
                        ALEX<span className="text-[#8FA4FF]">.</span>
                    </h3>

                    <div className="flex gap-7 text-xs text-white/60">
                        <a href="#home">BACK TO TOP ↑</a>
                        <a href="#work">PROJECTS</a>
                        <a href="#contact">CONTACT</a>
                    </div>

                    <p className="text-xs text-white/40">
                        © 2026 Alex Morgan. All rights reserved.
                    </p>
                </div>
            </section>
        </div>
    );
}

function BusinessWebsite() {
    const services = [
        {
            number: "01",
            title: "Digital Transformation",
            description: "Modernise your business with technology-driven strategies and smarter digital solutions.",
        },
        {
            number: "02",
            title: "Business Consulting",
            description: "Turn complex challenges into clear strategies that help your organisation grow.",
        },
        {
            number: "03",
            title: "Technology Solutions",
            description: "Build scalable digital systems designed around your business needs.",
        },
        {
            number: "04",
            title: "Growth Strategy",
            description: "Discover new opportunities, improve performance and build long-term success.",
        },
    ];

    const projects = [
        {
            name: "Digital Banking Platform",
            category: "FINTECH · DIGITAL TRANSFORMATION",
            image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1000",
        },
        {
            name: "Enterprise Innovation",
            category: "TECHNOLOGY · BUSINESS STRATEGY",
            image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1000",
        },
        {
            name: "Future of Work",
            category: "CONSULTING · DIGITAL SOLUTIONS",
            image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1000",
        },
    ];

    return (
        <div className="min-h-screen bg-white text-[#10243D]">

            {/* Announcement */}
            <div className="bg-[#10243D] px-6 py-3 text-center text-[10px] font-semibold tracking-[0.2em] text-white">
                BUILDING BETTER BUSINESSES THROUGH INNOVATION
            </div>

            {/* Navigation */}
            <nav className="flex items-center justify-between border-b border-gray-100 px-6 py-6 lg:px-16">
                <a href="#home">
                    <h1 className="text-2xl font-black tracking-tight">
                        NEXORA<span className="text-[#159BD7]">.</span>
                    </h1>
                    <p className="mt-1 text-[8px] font-bold tracking-[0.35em] text-gray-400">
                        BUSINESS & TECHNOLOGY
                    </p>
                </a>

                <div className="hidden items-center gap-8 text-xs font-semibold md:flex">
                    <a href="#about" className="hover:text-[#159BD7]">ABOUT</a>
                    <a href="#services" className="hover:text-[#159BD7]">SERVICES</a>
                    <a href="#projects" className="hover:text-[#159BD7]">PROJECTS</a>
                    <a href="#insights" className="hover:text-[#159BD7]">INSIGHTS</a>
                </div>

                <a
                    href="#contact"
                    className="bg-[#159BD7] px-6 py-3 text-xs font-bold text-white transition hover:bg-[#10243D]"
                >
                    LET'S CONNECT ↗
                </a>
            </nav>

            {/* Hero */}
            <section
                id="home"
                className="relative flex min-h-[620px] items-center bg-cover bg-center px-6 py-24 lg:px-20"
                style={{
                    backgroundImage:
                        "linear-gradient(90deg, rgba(8,27,49,.96), rgba(8,27,49,.65)), url('https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1800')",
                }}
            >
                <div className="max-w-3xl text-white">
                    <div className="flex items-center gap-3">
                        <span className="h-[2px] w-10 bg-[#159BD7]"></span>
                        <p className="text-xs font-bold tracking-[0.3em] text-[#62C7F2]">
                            YOUR PARTNER IN PROGRESS
                        </p>
                    </div>

                    <h2 className="mt-8 text-5xl font-bold leading-tight sm:text-7xl">
                        Building
                        <br />
                        Tomorrow,
                        <br />
                        <span className="text-[#48B9EB]">Today.</span>
                    </h2>

                    <p className="mt-7 max-w-xl text-sm leading-8 text-white/70">
                        We help ambitious businesses move forward through
                        strategic thinking, innovative technology and
                        solutions designed for a changing world.
                    </p>

                    <div className="mt-10 flex flex-wrap gap-4">
                        <a
                            href="#services"
                            className="bg-[#159BD7] px-8 py-4 text-xs font-bold tracking-widest text-white transition hover:bg-white hover:text-[#10243D]"
                        >
                            EXPLORE OUR SERVICES →
                        </a>

                        <a
                            href="#about"
                            className="border border-white/50 px-8 py-4 text-xs font-bold tracking-widest text-white transition hover:bg-white hover:text-[#10243D]"
                        >
                            DISCOVER NEXORA
                        </a>
                    </div>
                </div>
            </section>

            {/* Introduction */}
            <section id="about" className="grid items-center gap-14 px-6 py-24 lg:grid-cols-2 lg:px-20">
                <div>
                    <p className="text-xs font-bold tracking-[0.3em] text-[#159BD7]">
                        WHO WE ARE
                    </p>

                    <h2 className="mt-6 text-4xl font-bold leading-tight sm:text-5xl">
                        Turning Challenges
                        <br />
                        Into Opportunities.
                    </h2>

                    <p className="mt-7 text-sm leading-8 text-gray-500">
                        At Nexora, we believe progress happens when
                        innovative thinking meets purposeful action.
                        We work alongside organisations to understand
                        their challenges and create solutions that
                        deliver meaningful results.
                    </p>

                    <p className="mt-5 text-sm leading-8 text-gray-500">
                        Our approach combines business expertise,
                        technology and collaboration to help companies
                        adapt, evolve and achieve their ambitions.
                    </p>

                    <a
                        href="#services"
                        className="mt-8 inline-block border-b-2 border-[#159BD7] pb-2 text-xs font-bold tracking-widest"
                    >
                        LEARN MORE ABOUT US →
                    </a>
                </div>

                <div className="relative">
                    <img
                        src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1200"
                        alt="Business professionals collaborating"
                        className="h-[430px] w-full object-cover"
                    />

                    <div className="absolute -bottom-7 -left-4 bg-[#159BD7] px-8 py-7 text-white sm:-left-8">
                        <p className="text-4xl font-bold">10+</p>
                        <p className="mt-2 text-[10px] font-bold tracking-widest">
                            YEARS OF EXPERIENCE
                        </p>
                    </div>
                </div>
            </section>

            {/* Statistics */}
            <section className="bg-[#10243D] px-6 py-16 text-white lg:px-20">
                <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
                    {[
                        ["150+", "PROJECTS DELIVERED"],
                        ["85+", "HAPPY CLIENTS"],
                        ["12+", "COUNTRIES REACHED"],
                        ["98%", "CLIENT SATISFACTION"],
                    ].map(([number, label]) => (
                        <div key={label} className="text-center">
                            <h3 className="text-4xl font-bold text-[#48B9EB] sm:text-5xl">
                                {number}
                            </h3>
                            <p className="mt-3 text-[9px] font-bold tracking-widest text-white/60">
                                {label}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Services */}
            <section id="services" className="px-6 py-24 lg:px-20">
                <div className="max-w-2xl">
                    <p className="text-xs font-bold tracking-[0.3em] text-[#159BD7]">
                        WHAT WE DO
                    </p>

                    <h2 className="mt-5 text-4xl font-bold sm:text-5xl">
                        Solutions That Move
                        <br />
                        Your Business Forward.
                    </h2>

                    <p className="mt-5 text-sm leading-7 text-gray-500">
                        From strategic planning to technology implementation,
                        we provide the expertise businesses need to grow.
                    </p>
                </div>

                <div className="mt-14 grid gap-5 sm:grid-cols-2">
                    {services.map((service) => (
                        <div
                            key={service.number}
                            className="group border border-gray-200 p-8 transition duration-300 hover:-translate-y-1 hover:border-[#159BD7] hover:shadow-xl"
                        >
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-bold text-[#159BD7]">
                                    {service.number}
                                </span>

                                <span className="text-2xl text-gray-300 transition group-hover:text-[#159BD7]">
                                    ↗
                                </span>
                            </div>

                            <h3 className="mt-10 text-2xl font-bold">
                                {service.title}
                            </h3>

                            <p className="mt-5 text-sm leading-7 text-gray-500">
                                {service.description}
                            </p>

                            <div className="mt-8 h-[2px] w-10 bg-[#159BD7] transition-all group-hover:w-20"></div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="grid md:grid-cols-2">
                <div
                    className="min-h-[480px] bg-cover bg-center"
                    style={{
                        backgroundImage:
                            "url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200')",
                    }}
                />

                <div className="flex flex-col justify-center bg-[#10243D] px-8 py-20 text-white lg:px-16">
                    <p className="text-xs font-bold tracking-[0.3em] text-[#48B9EB]">
                        THE NEXORA DIFFERENCE
                    </p>

                    <h2 className="mt-6 text-4xl font-bold leading-tight">
                        More Than a Service.
                        <br />
                        A Strategic Partner.
                    </h2>

                    <div className="mt-10 space-y-8">
                        {[
                            ["01", "A People-First Approach", "We put collaboration and understanding at the centre of every solution."],
                            ["02", "Innovation That Matters", "We focus on practical innovation that creates real business value."],
                            ["03", "Built for the Future", "We design strategies and solutions that grow with your organisation."],
                        ].map(([number, title, description]) => (
                            <div key={number} className="flex gap-5">
                                <span className="text-sm font-bold text-[#48B9EB]">
                                    {number}
                                </span>

                                <div>
                                    <h3 className="font-bold">{title}</h3>
                                    <p className="mt-2 text-sm leading-7 text-white/60">
                                        {description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Projects */}
            <section id="projects" className="bg-[#F3F6F9] px-6 py-24 lg:px-20">
                <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
                    <div>
                        <p className="text-xs font-bold tracking-[0.3em] text-[#159BD7]">
                            OUR WORK
                        </p>

                        <h2 className="mt-5 text-4xl font-bold sm:text-5xl">
                            Results That Speak.
                        </h2>
                    </div>

                    <p className="max-w-sm text-sm leading-7 text-gray-500">
                        A glimpse into how we help organisations
                        transform ideas into impactful outcomes.
                    </p>
                </div>

                <div className="grid gap-8 md:grid-cols-3">
                    {projects.map((project) => (
                        <div key={project.name} className="group">
                            <div className="overflow-hidden">
                                <img
                                    src={project.image}
                                    alt={project.name}
                                    className="h-[280px] w-full object-cover transition duration-700 group-hover:scale-105"
                                />
                            </div>

                            <p className="mt-6 text-[9px] font-bold tracking-widest text-[#159BD7]">
                                {project.category}
                            </p>

                            <div className="mt-3 flex items-center justify-between gap-3">
                                <h3 className="text-xl font-bold">
                                    {project.name}
                                </h3>

                                <span className="text-xl text-[#159BD7]">
                                    ↗
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Testimonials */}
            <section id="insights" className="px-6 py-24 text-center lg:px-20">
                <p className="text-xs font-bold tracking-[0.3em] text-[#159BD7]">
                    CLIENT EXPERIENCES
                </p>

                <h2 className="mt-5 text-4xl font-bold">
                    Trusted to Make a Difference.
                </h2>

                <div className="mx-auto mt-14 grid max-w-5xl gap-7 md:grid-cols-2">
                    {[
                        ["Nexora helped us rethink our digital strategy and gave us a clear direction for growth.", "Sarah Johnson", "CEO, Finova"],
                        ["Their team understood our challenges and delivered solutions that genuinely improved our business.", "David Williams", "Director, Vertex Group"],
                    ].map(([review, name, role]) => (
                        <div key={name} className="bg-[#F3F6F9] p-9 text-left">
                            <p className="text-3xl text-[#159BD7]">“</p>

                            <p className="mt-3 text-base leading-8 text-gray-600">
                                {review}
                            </p>

                            <div className="mt-8 border-t border-gray-200 pt-6">
                                <h3 className="text-sm font-bold">{name}</h3>
                                <p className="mt-1 text-xs text-gray-500">{role}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Contact CTA */}
            <section
                id="contact"
                className="bg-[#159BD7] px-6 py-24 text-center text-white"
            >
                <p className="text-xs font-bold tracking-[0.3em] text-white/75">
                    READY FOR WHAT'S NEXT?
                </p>

                <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-bold leading-tight sm:text-6xl">
                    Let's Build Something
                    <br />
                    Extraordinary Together.
                </h2>

                <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/80">
                    Every great business journey starts with a conversation.
                    Discover what we can achieve together.
                </p>

                <button
                    type="button"
                    className="mt-9 bg-white px-9 py-4 text-xs font-bold tracking-widest text-[#10243D] transition hover:bg-[#10243D] hover:text-white"
                >
                    GET IN TOUCH ↗
                </button>
            </section>

            {/* Footer */}
            <footer className="bg-[#091A2C] px-6 py-14 text-white lg:px-16">
                <div className="grid gap-12 md:grid-cols-4">
                    <div className="md:col-span-2">
                        <h2 className="text-3xl font-black">
                            NEXORA<span className="text-[#159BD7]">.</span>
                        </h2>

                        <p className="mt-5 max-w-sm text-sm leading-7 text-white/50">
                            Building better businesses through innovation,
                            strategy and technology.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-xs font-bold tracking-widest">
                            QUICK LINKS
                        </h3>

                        <div className="mt-6 space-y-4 text-sm text-white/50">
                            <p><a href="#home">Home</a></p>
                            <p><a href="#about">About Us</a></p>
                            <p><a href="#services">Services</a></p>
                            <p><a href="#projects">Our Work</a></p>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-xs font-bold tracking-widest">
                            GET IN TOUCH
                        </h3>

                        <div className="mt-6 space-y-4 text-sm text-white/50">
                            <p>hello@nexora.example</p>
                            <p>Business Enquiries</p>
                            <p>Partnerships</p>
                        </div>
                    </div>
                </div>

                <div className="mt-14 border-t border-white/10 pt-7 text-center text-xs text-white/40">
                    © 2026 NEXORA. All rights reserved.
                </div>
            </footer>
        </div>
    );
}

function EducationWebsite() {
    return (
        <div className="min-h-screen bg-[#EFF5FF] text-[#172B4D]">

            {/* Announcement */}
            <div className="bg-[#123B78] px-6 py-3 text-center text-sm text-white">
                Build your future with knowledge. Explore courses at EDUVISTA.
            </div>

            {/* Navigation */}
            <nav className="flex items-center justify-between border-b border-gray-200 bg-white px-8 py-5">
                <h1 className="text-2xl font-extrabold tracking-tight text-[#123B78]">
                    EDU<span className="text-[#4F8FF7]">VISTA.</span>
                </h1>

                <div className="hidden items-center gap-8 text-sm font-semibold md:flex">
                    <a href="#home" className="hover:text-blue-600">Home</a>
                    <a href="#courses" className="hover:text-blue-600">Courses</a>
                    <a href="#about" className="hover:text-blue-600">About</a>
                    <a href="#instructors" className="hover:text-blue-600">Instructors</a>
                </div>

                <button type="button" className="rounded-lg bg-[#4F8FF7] px-5 py-3 text-sm font-bold text-white">
                    Explore Learning
                </button>
            </nav>

            {/* Hero */}
            <section id="home" className="grid items-center gap-12 px-8 py-20 lg:grid-cols-2 lg:px-20">
                <div>
                    <span className="text-sm font-bold uppercase tracking-[3px] text-[#4F8FF7]">
                        Learn Without Limits
                    </span>

                    <h2 className="mt-6 text-5xl font-extrabold leading-tight text-[#123B78] lg:text-6xl">
                        Knowledge Today.
                        <span className="block text-[#4F8FF7]">Success Tomorrow.</span>
                    </h2>

                    <p className="mt-6 max-w-lg text-lg leading-8 text-gray-600">
                        Discover new skills, learn from experienced educators
                        and unlock opportunities through learning designed
                        around your ambitions.
                    </p>

                    <div className="mt-9 flex flex-wrap gap-4">
                        <a href="#courses" className="rounded-lg bg-[#4F8FF7] px-7 py-4 font-bold text-white shadow-lg">
                            Explore Courses ↗
                        </a>

                        <a href="#about" className="rounded-lg border border-gray-300 px-7 py-4 font-bold text-[#123B78]">
                            Discover EDUVISTA
                        </a>
                    </div>

                    <div className="mt-12 flex gap-10">
                        <div>
                            <h3 className="text-3xl font-extrabold">25K+</h3>
                            <p className="mt-1 text-sm text-gray-500">Active Learners</p>
                        </div>

                        <div>
                            <h3 className="text-3xl font-extrabold">120+</h3>
                            <p className="mt-1 text-sm text-gray-500">Expert Courses</p>
                        </div>

                        <div>
                            <h3 className="text-3xl font-extrabold">40+</h3>
                            <p className="mt-1 text-sm text-gray-500">Instructors</p>
                        </div>
                    </div>
                </div>

                <div className="relative">
                    <img
                        src="https://images.unsplash.com/photo-1562774053-701939374585?w=1000"
                        alt="University students walking across campus"
                        className="h-[480px] w-full rounded-3xl object-cover shadow-2xl"
                    />

                    <div className="absolute -bottom-7 -left-5 rounded-2xl bg-white p-6 shadow-xl">
                        <p className="text-sm text-gray-500">Learning community</p>
                        <p className="mt-1 text-2xl font-extrabold text-[#123B78]">
                            Growing Together.
                        </p>
                    </div>
                </div>
            </section>

            {/* Categories */}
            <section className="bg-white px-8 py-20 lg:px-20">
                <div className="text-center">
                    <p className="text-sm font-bold uppercase tracking-[3px] text-[#4F8FF7]">
                        Find Your Direction
                    </p>

                    <h2 className="mt-4 text-4xl font-extrabold text-[#123B78]">
                        Explore Learning Categories
                    </h2>

                    <p className="mt-4 text-gray-500">
                        Discover a learning path that matches your interests.
                    </p>
                </div>

                <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {[
                        ["💻", "Technology", "Programming, AI & Development"],
                        ["📊", "Business", "Management & Entrepreneurship"],
                        ["🎨", "Creative Arts", "Design, Photography & Media"],
                        ["📈", "Finance", "Accounting & Investments"],
                    ].map(([icon, title, description]) => (
                        <div key={title} className="rounded-2xl border border-gray-200 bg-[#EFF5FF] p-7 transition hover:-translate-y-2 hover:shadow-xl">
                            <span className="text-4xl">{icon}</span>
                            <h3 className="mt-5 text-xl font-bold">{title}</h3>
                            <p className="mt-2 text-sm leading-6 text-gray-500">{description}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Featured Courses */}
            <section id="courses" className="px-8 py-20 lg:px-20">
                <div className="flex flex-wrap items-end justify-between gap-5">
                    <div>
                        <p className="text-sm font-bold uppercase tracking-[3px] text-[#4F8FF7]">
                            Learn Something New
                        </p>
                        <h2 className="mt-4 text-4xl font-extrabold text-[#123B78]">
                            Featured Courses
                        </h2>
                    </div>

                    <span className="font-semibold text-[#4F8FF7]">
                        Discover your next skill →
                    </span>
                </div>

                <div className="mt-12 grid gap-8 md:grid-cols-3">
                    {[
                        {
                            title: "Complete Web Development",
                            category: "TECHNOLOGY",
                            instructor: "James Wilson",
                            duration: "12 Weeks",
                            image: "photo-1498050108023-c5249f4df085",
                            rating: "4.9",
                        },
                        {
                            title: "UI/UX Design Masterclass",
                            category: "DESIGN",
                            instructor: "Sarah Mitchell",
                            duration: "8 Weeks",
                            image: "photo-1561070791-2526d30994b5",
                            rating: "4.8",
                        },
                        {
                            title: "Business Strategy Essentials",
                            category: "BUSINESS",
                            instructor: "David Anderson",
                            duration: "10 Weeks",
                            image: "photo-1454165804606-c3d57bc86b40",
                            rating: "4.9",
                        },
                    ].map((course) => (
                        <div key={course.title} className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-2 hover:shadow-xl">
                            <img
                                src={`https://images.unsplash.com/${course.image}?w=800`}
                                alt={course.title}
                                className="h-56 w-full object-cover"
                            />

                            <div className="p-6">
                                <p className="text-xs font-bold tracking-widest text-[#4F8FF7]">
                                    {course.category}
                                </p>

                                <h3 className="mt-3 text-xl font-bold text-[#123B78]">
                                    {course.title}
                                </h3>

                                <p className="mt-3 text-sm text-gray-500">
                                    By {course.instructor}
                                </p>

                                <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-5 text-sm">
                                    <span className="text-gray-500">{course.duration}</span>
                                    <span className="font-bold text-amber-500">★ {course.rating}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* About */}
            <section id="about" className="grid items-center gap-12 bg-[#123B78] px-8 py-20 text-white lg:grid-cols-2 lg:px-20">
                <div>
                    <p className="text-sm font-bold uppercase tracking-[3px] text-[#A9CBFF]">
                        Why EDUVISTA
                    </p>

                    <h2 className="mt-5 text-4xl font-extrabold leading-tight">
                        Education That Moves You Forward.
                    </h2>

                    <p className="mt-6 leading-8 text-blue-100/70">
                        We believe learning should be accessible, engaging and
                        meaningful. Our platform brings quality education,
                        experienced instructors and practical knowledge together.
                    </p>

                    <div className="mt-9 space-y-5">
                        {[
                            "Learn at your own pace",
                            "Industry-experienced instructors",
                            "Practical and career-focused lessons",
                            "Flexible online learning experience",
                        ].map((item) => (
                            <p key={item} className="flex items-center gap-3">
                                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-400/20 text-blue-300">✓</span>
                                {item}
                            </p>
                        ))}
                    </div>
                </div>

                <img
                    src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1000"
                    alt="Students collaborating on a learning project"
                    className="h-[420px] w-full rounded-3xl object-cover"
                />
            </section>

            {/* Instructors */}
            <section id="instructors" className="px-8 py-20 lg:px-20">
                <div className="text-center">
                    <p className="text-sm font-bold uppercase tracking-[3px] text-[#4F8FF7]">
                        Meet Our Educators
                    </p>

                    <h2 className="mt-4 text-4xl font-extrabold text-[#123B78]">
                        Learn From The Best
                    </h2>
                </div>

                <div className="mt-12 grid gap-8 sm:grid-cols-3">
                    {[
                        ["photo-1500648767791-00dcc994a43e", "James Wilson", "Technology Educator"],
                        ["photo-1580489944761-15a19d654956", "Sarah Mitchell", "Creative Design Mentor"],
                        ["photo-1506794778202-cad84cf45f1d", "David Anderson", "Business Consultant"],
                    ].map(([image, name, role]) => (
                        <div key={name} className="rounded-2xl bg-white p-5 text-center shadow-sm">
                            <img
                                src={`https://images.unsplash.com/${image}?w=500`}
                                alt={name}
                                className="mx-auto h-36 w-36 rounded-full object-cover"
                            />
                            <h3 className="mt-5 text-xl font-bold text-[#123B78]">{name}</h3>
                            <p className="mt-2 text-sm text-gray-500">{role}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA */}
            <section className="px-8 pb-20">
                <div className="rounded-3xl bg-[#4F8FF7] px-8 py-16 text-center text-white">
                    <h2 className="text-4xl font-extrabold">
                        Your Next Chapter Starts Here.
                    </h2>

                    <p className="mx-auto mt-5 max-w-xl leading-7 text-blue-100">
                        Explore new possibilities and take the next step in your learning journey.
                    </p>

                    <button type="button" className="mt-8 rounded-lg bg-white px-8 py-4 font-bold text-[#123B78]">
                        Start Exploring
                    </button>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-[#0B2854] px-8 py-10 text-center text-white">
                <h2 className="text-2xl font-extrabold">
                    EDU<span className="text-[#A9CBFF]">VISTA.</span>
                </h2>

                <p className="mt-3 text-sm text-blue-100/60">
                    Learn Today. Lead Tomorrow.
                </p>

                <p className="mt-8 text-xs text-blue-100/40">
                    © 2026 EDUVISTA. All rights reserved.
                </p>
            </footer>

        </div>
    );
}

function HealthcareWebsite() {
    return (
        <div className="min-h-screen bg-[#F0FDFA] text-[#134E4A]">

            {/* Announcement */}
            <div className="bg-[#134E4A] px-6 py-3 text-center text-sm text-white">
                Your Health, Our Priority. Book Your Consultation Today.
            </div>

            {/* Navigation */}
            <nav className="flex flex-wrap items-center justify-between gap-5 border-b border-teal-100 bg-white px-8 py-5 lg:px-16">
                <h1 className="text-2xl font-extrabold tracking-tight">
                    VITAL<span className="text-[#0F766E]">CARE.</span>
                </h1>

                <div className="flex flex-wrap gap-6 text-sm font-semibold">
                    <a href="#home" className="hover:text-teal-600">Home</a>
                    <a href="#services" className="hover:text-teal-600">Services</a>
                    <a href="#doctors" className="hover:text-teal-600">Doctors</a>
                    <a href="#about" className="hover:text-teal-600">About</a>
                </div>

                <a href="#contact" className="rounded-lg bg-[#0F766E] px-5 py-3 text-sm font-bold text-white">
                    Contact Us
                </a>
            </nav>

            {/* Hero */}
            <section id="home" className="grid items-center gap-12 px-8 py-20 lg:grid-cols-2 lg:px-20">
                <div>
                    <span className="rounded-full bg-[#D1FAE5] px-4 py-2 text-xs font-bold uppercase tracking-widest text-[#0F766E]">
                        Caring For Your Tomorrow
                    </span>

                    <h2 className="mt-7 text-5xl font-extrabold leading-tight lg:text-6xl">
                        Better Health.
                        <span className="block text-[#0F766E]">Better Living.</span>
                    </h2>

                    <p className="mt-6 max-w-lg text-lg leading-8 text-gray-600">
                        Experience compassionate healthcare with expert doctors,
                        modern facilities and personalised treatment designed
                        around your wellbeing.
                    </p>

                    <div className="mt-9 flex flex-wrap gap-4">
                        <a href="#doctors" className="rounded-lg bg-[#0F766E] px-7 py-4 font-bold text-white shadow-lg">
                            Meet Our Doctors →
                        </a>

                        <a href="#services" className="rounded-lg border border-teal-300 px-7 py-4 font-bold text-[#134E4A]">
                            Explore Services
                        </a>
                    </div>

                    <div className="mt-12 flex flex-wrap gap-10">
                        <div>
                            <h3 className="text-3xl font-extrabold">15K+</h3>
                            <p className="mt-1 text-sm text-gray-500">Happy Patients</p>
                        </div>
                        <div>
                            <h3 className="text-3xl font-extrabold">25+</h3>
                            <p className="mt-1 text-sm text-gray-500">Expert Doctors</p>
                        </div>
                        <div>
                            <h3 className="text-3xl font-extrabold">12+</h3>
                            <p className="mt-1 text-sm text-gray-500">Specialities</p>
                        </div>
                    </div>
                </div>

                <div className="relative">
                    <img
                        src="https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=1000"
                        alt="Healthcare professionals working together"
                        className="h-[470px] w-full rounded-3xl object-cover shadow-xl"
                    />

                    <div className="absolute -bottom-6 -left-5 rounded-2xl bg-white p-6 shadow-xl">
                        <p className="text-sm text-gray-500">Your wellbeing matters</p>
                        <p className="mt-1 text-xl font-extrabold text-[#0F766E]">
                            Care You Can Trust.
                        </p>
                    </div>
                </div>
            </section>

            {/* Services */}
            <section id="services" className="bg-white px-8 py-20 lg:px-20">
                <div className="text-center">
                    <p className="text-sm font-bold uppercase tracking-widest text-[#0F766E]">
                        What We Offer
                    </p>
                    <h2 className="mt-4 text-4xl font-extrabold">
                        Healthcare For Every Need
                    </h2>
                    <p className="mx-auto mt-4 max-w-xl text-gray-500">
                        Comprehensive medical services focused on keeping
                        you and your family healthy.
                    </p>
                </div>

                <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {[
                        ["🩺", "General Medicine", "Everyday healthcare and preventive consultations."],
                        ["❤️", "Cardiology", "Specialised care for your heart and circulation."],
                        ["🦷", "Dental Care", "Complete oral health and dental treatments."],
                        ["🧠", "Neurology", "Expert diagnosis and neurological care."],
                        ["👶", "Paediatrics", "Dedicated medical care for children."],
                        ["🔬", "Diagnostics", "Modern testing and accurate health assessments."],
                    ].map(([icon, title, description]) => (
                        <div key={title} className="rounded-2xl border border-teal-100 bg-[#F0FDFA] p-8 transition hover:-translate-y-2 hover:shadow-xl">
                            <span className="text-4xl">{icon}</span>
                            <h3 className="mt-5 text-xl font-bold">{title}</h3>
                            <p className="mt-3 text-sm leading-7 text-gray-500">{description}</p>
                            <a href="#contact" className="mt-5 inline-block text-sm font-bold text-[#0F766E]">
                                Learn More →
                            </a>
                        </div>
                    ))}
                </div>
            </section>

            {/* About */}
            <section id="about" className="grid items-center gap-12 px-8 py-20 lg:grid-cols-2 lg:px-20">
                <img
                    src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1000"
                    alt="Doctor providing patient care"
                    className="h-[430px] w-full rounded-3xl object-cover shadow-lg"
                />

                <div>
                    <p className="text-sm font-bold uppercase tracking-widest text-[#0F766E]">
                        About VitalCare
                    </p>

                    <h2 className="mt-5 text-4xl font-extrabold leading-tight">
                        Healthcare Built Around You.
                    </h2>

                    <p className="mt-6 leading-8 text-gray-600">
                        At VitalCare, we believe quality healthcare begins
                        with understanding people. Our experienced medical
                        team combines modern technology with compassionate
                        care to support every patient's journey.
                    </p>

                    <div className="mt-8 space-y-5">
                        {[
                            "Experienced medical professionals",
                            "Modern diagnostic facilities",
                            "Patient-focused treatment plans",
                            "Comfortable and caring environment",
                        ].map((item) => (
                            <p key={item} className="flex items-center gap-3 font-semibold">
                                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#D1FAE5] text-[#0F766E]">✓</span>
                                {item}
                            </p>
                        ))}
                    </div>
                </div>
            </section>

            {/* Doctors */}
            <section id="doctors" className="bg-white px-8 py-20 lg:px-20">
                <div className="text-center">
                    <p className="text-sm font-bold uppercase tracking-widest text-[#0F766E]">
                        Our Medical Team
                    </p>
                    <h2 className="mt-4 text-4xl font-extrabold">
                        Meet Our Specialists
                    </h2>
                </div>

                <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {[
                        ["photo-1612349317150-e413f6a5b16d", "Dr. Michael Carter", "Cardiologist"],
                        ["photo-1559839734-2b71ea197ec2", "Dr. Emily Roberts", "General Physician"],
                        ["photo-1622253692010-333f2da6031d", "Dr. James Wilson", "Neurologist"],
                    ].map(([image, name, role]) => (
                        <div key={name} className="overflow-hidden rounded-2xl border border-teal-100 bg-[#F0FDFA] p-5 text-center">
                            <img
                                src={`https://images.unsplash.com/${image}?w=600`}
                                alt={name}
                                className="h-72 w-full rounded-xl object-cover"
                            />
                            <h3 className="mt-5 text-xl font-bold">{name}</h3>
                            <p className="mt-2 text-sm font-medium text-[#0F766E]">{role}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Testimonial */}
            <section className="px-8 py-20 lg:px-20">
                <div className="mx-auto max-w-3xl rounded-3xl bg-[#D1FAE5] px-8 py-14 text-center">
                    <p className="text-sm font-bold uppercase tracking-widest text-[#0F766E]">
                        Patient Stories
                    </p>

                    <h2 className="mt-5 text-3xl font-extrabold">
                        Care That Makes A Difference.
                    </h2>

                    <p className="mt-6 text-lg italic leading-8 text-[#134E4A]">
                        "The doctors made me feel comfortable and supported
                        throughout my treatment. The entire experience was
                        professional and reassuring."
                    </p>

                    <p className="mt-6 font-bold">— A Happy Patient</p>
                </div>
            </section>

            {/* Contact */}
            <section id="contact" className="px-8 pb-20">
                <div className="rounded-3xl bg-[#0F766E] px-8 py-16 text-center text-white">
                    <h2 className="text-4xl font-extrabold">
                        Your Health Deserves The Best.
                    </h2>

                    <p className="mx-auto mt-5 max-w-xl leading-7 text-teal-50">
                        Take the first step towards better health.
                        Connect with our healthcare team today.
                    </p>

                    <button type="button" className="mt-8 rounded-lg bg-white px-8 py-4 font-bold text-[#134E4A]">
                        Get In Touch
                    </button>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-[#134E4A] px-8 py-12 text-center text-white">
                <h2 className="text-2xl font-extrabold">
                    VITAL<span className="text-[#6EE7B7]">CARE.</span>
                </h2>

                <p className="mt-3 text-sm text-teal-100">
                    Compassionate Care. Healthier Lives.
                </p>

                <p className="mt-8 text-xs text-teal-100/50">
                    © 2026 VITALCARE. All rights reserved.
                </p>
            </footer>

        </div>
    );
}

function RealEstateWebsite() {
    return (
        <div className="min-h-screen bg-[#F8F5EF] text-[#263B32]">

            {/* Announcement */}
            <div className="bg-[#174D3C] px-6 py-3 text-center text-sm text-white">
                Find a Place to Call Home. Discover Exceptional Properties.
            </div>

            {/* Navigation */}
            <nav className="flex flex-wrap items-center justify-between gap-5 border-b border-[#E8DFD1] bg-[#F8F5EF] px-8 py-6 lg:px-16">
                <h1 className="text-2xl font-extrabold tracking-tight">
                    HAVEN<span className="text-[#A8895B]">.</span>
                </h1>

                <div className="flex flex-wrap gap-6 text-sm font-semibold">
                    <a href="#home">Home</a>
                    <a href="#properties">Properties</a>
                    <a href="#about">About</a>
                    <a href="#agents">Our Agents</a>
                </div>

                <a href="#contact" className="bg-[#174D3C] px-6 py-3 text-sm font-bold text-white">
                    Contact Us
                </a>
            </nav>

            {/* Hero */}
            <section id="home" className="relative min-h-[620px] overflow-hidden">
                <img
                    src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1800"
                    alt="Luxury modern residential property"
                    className="absolute inset-0 h-full w-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-r from-[#142D23]/90 via-[#142D23]/60 to-transparent" />

                <div className="relative flex min-h-[620px] items-center px-8 py-20 lg:px-20">
                    <div className="max-w-2xl text-white">
                        <p className="text-sm font-bold uppercase tracking-[4px] text-[#D8C3A5]">
                            Discover Exceptional Living
                        </p>

                        <h2 className="mt-7 text-5xl font-extrabold leading-tight lg:text-7xl">
                            Find Your
                            <span className="block text-[#D8C3A5]">Perfect Place.</span>
                        </h2>

                        <p className="mt-7 max-w-lg text-lg leading-8 text-white/80">
                            Explore thoughtfully selected properties and
                            discover spaces that reflect your lifestyle,
                            ambitions and dreams.
                        </p>

                        <a href="#properties" className="mt-9 inline-block bg-[#D8C3A5] px-8 py-4 font-bold text-[#263B32]">
                            Explore Properties →
                        </a>
                    </div>
                </div>
            </section>

            {/* Introduction */}
            <section className="px-8 py-20 text-center lg:px-20">
                <p className="text-sm font-bold uppercase tracking-[3px] text-[#A8895B]">
                    A Better Way To Find Home
                </p>

                <h2 className="mt-5 text-4xl font-extrabold">
                    Spaces Worth Coming Home To.
                </h2>

                <p className="mx-auto mt-5 max-w-2xl leading-8 text-gray-600">
                    From contemporary city apartments to peaceful family
                    residences, discover properties selected for quality,
                    comfort and timeless appeal.
                </p>
            </section>

            {/* Property Types */}
            <section className="bg-white px-8 py-20 lg:px-20">
                <div className="text-center">
                    <p className="text-sm font-bold uppercase tracking-widest text-[#A8895B]">
                        Explore Your Options
                    </p>

                    <h2 className="mt-4 text-4xl font-extrabold">
                        Find The Right Property
                    </h2>
                </div>

                <div className="mt-12 grid gap-6 sm:grid-cols-3">
                    {[
                        ["🏡", "Residential", "Comfortable spaces for everyday living."],
                        ["🏢", "Commercial", "Properties designed for business growth."],
                        ["🌳", "Land & Plots", "Find the perfect space for your plans."],
                    ].map(([icon, title, description]) => (
                        <div key={title} className="border border-[#E8DFD1] bg-[#F8F5EF] p-9 text-center transition hover:-translate-y-2 hover:shadow-lg">
                            <span className="text-4xl">{icon}</span>
                            <h3 className="mt-5 text-xl font-bold">{title}</h3>
                            <p className="mt-3 text-sm leading-7 text-gray-500">{description}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Featured Properties */}
            <section id="properties" className="px-8 py-20 lg:px-20">
                <div>
                    <p className="text-sm font-bold uppercase tracking-widest text-[#A8895B]">
                        Curated For You
                    </p>

                    <h2 className="mt-4 text-4xl font-extrabold">
                        Featured Properties
                    </h2>

                    <p className="mt-4 text-gray-500">
                        Explore some of our handpicked spaces.
                    </p>
                </div>

                <div className="mt-12 grid gap-8 md:grid-cols-3">
                    {[
                        {
                            image: "photo-1600607687939-ce8a6c25118c",
                            name: "The Modern Residence",
                            location: "Beverly Hills, California",
                            price: "$850,000",
                            type: "LUXURY VILLA",
                        },
                        {
                            image: "photo-1600566753086-00f18fb6b3ea",
                            name: "The Urban Apartment",
                            location: "Downtown, New York",
                            price: "$520,000",
                            type: "CITY APARTMENT",
                        },
                        {
                            image: "photo-1600047509807-ba8f99d2cdde",
                            name: "The Garden Estate",
                            location: "Austin, Texas",
                            price: "$690,000",
                            type: "FAMILY HOME",
                        },
                    ].map((property) => (
                        <div key={property.name} className="overflow-hidden border border-[#E8DFD1] bg-white shadow-sm transition hover:-translate-y-2 hover:shadow-xl">
                            <div className="relative">
                                <img
                                    src={`https://images.unsplash.com/${property.image}?w=900`}
                                    alt={property.name}
                                    className="h-64 w-full object-cover"
                                />

                                <span className="absolute left-4 top-4 bg-[#174D3C] px-4 py-2 text-xs font-bold text-white">
                                    {property.type}
                                </span>
                            </div>

                            <div className="p-6">
                                <p className="text-sm text-gray-500">📍 {property.location}</p>

                                <h3 className="mt-3 text-xl font-bold">
                                    {property.name}
                                </h3>

                                <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-5">
                                    <span className="text-xl font-extrabold text-[#174D3C]">
                                        {property.price}
                                    </span>

                                    <span className="text-sm font-semibold text-[#A8895B]">
                                        View Property →
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* About */}
            <section id="about" className="grid items-center gap-12 bg-[#174D3C] px-8 py-20 text-white lg:grid-cols-2 lg:px-20">
                <div>
                    <p className="text-sm font-bold uppercase tracking-widest text-[#D8C3A5]">
                        The Haven Difference
                    </p>

                    <h2 className="mt-5 text-4xl font-extrabold leading-tight">
                        More Than Properties. We Find Possibilities.
                    </h2>

                    <p className="mt-6 leading-8 text-white/70">
                        At Haven Properties, finding a property is about
                        finding the right place for your next chapter.
                        Our team combines local knowledge with personalised
                        guidance to make your property journey easier.
                    </p>

                    <div className="mt-8 space-y-5">
                        {[
                            "Carefully selected property listings",
                            "Personalised property recommendations",
                            "Experienced real estate professionals",
                            "Guidance throughout your property journey",
                        ].map((item) => (
                            <p key={item} className="flex items-center gap-3">
                                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 text-[#D8C3A5]">✓</span>
                                {item}
                            </p>
                        ))}
                    </div>
                </div>

                <img
                    src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1000"
                    alt="Elegant luxury property interior"
                    className="h-[430px] w-full object-cover"
                />
            </section>

            {/* Agents */}
            <section id="agents" className="px-8 py-20 lg:px-20">
                <div className="text-center">
                    <p className="text-sm font-bold uppercase tracking-widest text-[#A8895B]">
                        Meet The Team
                    </p>

                    <h2 className="mt-4 text-4xl font-extrabold">
                        Your Property Partners
                    </h2>
                </div>

                <div className="mt-12 grid gap-8 sm:grid-cols-3">
                    {[
                        ["photo-1560250097-0b93528c311a", "Daniel Brooks", "Senior Property Advisor"],
                        ["photo-1573496359142-b8d87734a5a2", "Sophia Bennett", "Luxury Property Specialist"],
                        ["photo-1519085360753-af0119f7cbe7", "Oliver James", "Commercial Property Consultant"],
                    ].map(([image, name, role]) => (
                        <div key={name} className="bg-white p-6 text-center shadow-sm">
                            <img
                                src={`https://images.unsplash.com/${image}?w=500`}
                                alt={name}
                                className="mx-auto h-36 w-36 rounded-full object-cover"
                            />

                            <h3 className="mt-5 text-xl font-bold">{name}</h3>
                            <p className="mt-2 text-sm text-[#A8895B]">{role}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Contact */}
            <section id="contact" className="px-8 pb-20">
                <div className="bg-[#E9DFC9] px-8 py-16 text-center">
                    <p className="text-sm font-bold uppercase tracking-widest text-[#174D3C]">
                        Your Next Chapter Begins Here
                    </p>

                    <h2 className="mt-5 text-4xl font-extrabold">
                        Let's Find Your Place.
                    </h2>

                    <p className="mx-auto mt-5 max-w-xl leading-7 text-gray-600">
                        Discover exceptional properties and take the next
                        step towards finding your perfect space.
                    </p>

                    <button type="button" className="mt-8 bg-[#174D3C] px-8 py-4 font-bold text-white">
                        Get In Touch
                    </button>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-[#142D23] px-8 py-12 text-center text-white">
                <h2 className="text-2xl font-extrabold">
                    HAVEN<span className="text-[#D8C3A5]">.</span>
                </h2>

                <p className="mt-3 text-sm text-white/60">
                    Find Your Space. Find Your Haven.
                </p>

                <p className="mt-8 text-xs text-white/40">
                    © 2026 HAVEN PROPERTIES. All rights reserved.
                </p>
            </footer>

        </div>
    );
}

function TravelWebsite() {
    return (
        <div className="min-h-screen bg-[#F0F9FF] text-[#123047]">

            {/* Announcement */}
            <div className="bg-[#075985] px-6 py-3 text-center text-sm text-white">
                Your Next Adventure Awaits. Explore The World With Us.
            </div>

            {/* Navigation */}
            <nav className="flex flex-wrap items-center justify-between gap-5 bg-white px-8 py-5 lg:px-16">
                <h1 className="text-2xl font-extrabold tracking-tight">
                    WANDER<span className="text-[#FF8066]">LUST.</span>
                </h1>

                <div className="flex flex-wrap gap-6 text-sm font-semibold">
                    <a href="#home">Home</a>
                    <a href="#destinations">Destinations</a>
                    <a href="#experiences">Experiences</a>
                    <a href="#about">About</a>
                </div>

                <a href="#destinations" className="rounded-full bg-[#FF8066] px-6 py-3 text-sm font-bold text-white">
                    Explore Trips
                </a>
            </nav>

            {/* Hero */}
            <section id="home" className="relative min-h-[650px] overflow-hidden">
                <img
                    src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1800"
                    alt="Beautiful mountain lake travel destination"
                    className="absolute inset-0 h-full w-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-r from-[#062E46]/80 via-[#062E46]/40 to-transparent" />

                <div className="relative flex min-h-[650px] items-center px-8 py-20 lg:px-20">
                    <div className="max-w-2xl text-white">
                        <p className="text-sm font-bold uppercase tracking-[4px] text-[#FFB19F]">
                            Discover Beyond The Ordinary
                        </p>

                        <h2 className="mt-7 text-5xl font-extrabold leading-tight lg:text-7xl">
                            The World Is
                            <span className="block text-[#FFB19F]">Waiting For You.</span>
                        </h2>

                        <p className="mt-7 max-w-lg text-lg leading-8 text-white/80">
                            Discover breathtaking destinations, unforgettable
                            experiences and journeys that turn ordinary
                            moments into extraordinary memories.
                        </p>

                        <a href="#destinations" className="mt-9 inline-block rounded-full bg-[#FF8066] px-8 py-4 font-bold text-white">
                            Discover Destinations →
                        </a>
                    </div>
                </div>
            </section>

            {/* Introduction */}
            <section className="px-8 py-20 text-center lg:px-20">
                <p className="text-sm font-bold uppercase tracking-widest text-[#FF8066]">
                    Travel Your Way
                </p>

                <h2 className="mt-5 text-4xl font-extrabold">
                    Every Journey Tells A Story.
                </h2>

                <p className="mx-auto mt-5 max-w-2xl leading-8 text-gray-600">
                    Whether you dream of peaceful beaches, exciting city
                    escapes or mountain adventures, find inspiration for
                    your next unforgettable journey.
                </p>
            </section>

            {/* Destinations */}
            <section id="destinations" className="bg-white px-8 py-20 lg:px-20">
                <div className="text-center">
                    <p className="text-sm font-bold uppercase tracking-widest text-[#FF8066]">
                        Explore The World
                    </p>

                    <h2 className="mt-4 text-4xl font-extrabold">
                        Popular Destinations
                    </h2>

                    <p className="mt-4 text-gray-500">
                        Find the destination that speaks to you.
                    </p>
                </div>

                <div className="mt-12 grid gap-7 md:grid-cols-3">
                    {[
                        ["photo-1516483638261-f4dbaf036963", "Amalfi Coast", "Italy", "Coastal Escape"],
                        ["photo-1500530855697-b586d89ba3ee", "Swiss Alps", "Switzerland", "Mountain Adventure"],
                        ["photo-1533105079780-92b9be482077", "Santorini", "Greece", "Island Getaway"],
                    ].map(([image, name, location, type]) => (
                        <div key={name} className="group relative h-[420px] overflow-hidden rounded-2xl">
                            <img
                                src={`https://images.unsplash.com/${image}?w=900`}
                                alt={name}
                                className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-[#062E46]/90 via-transparent to-transparent" />

                            <div className="absolute bottom-0 p-7 text-white">
                                <p className="text-xs font-bold uppercase tracking-widest text-[#FFB19F]">
                                    {type}
                                </p>

                                <h3 className="mt-3 text-3xl font-extrabold">{name}</h3>
                                <p className="mt-2 text-sm text-white/80">📍 {location}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Experiences */}
            <section id="experiences" className="px-8 py-20 lg:px-20">
                <div className="text-center">
                    <p className="text-sm font-bold uppercase tracking-widest text-[#FF8066]">
                        Travel Experiences
                    </p>

                    <h2 className="mt-4 text-4xl font-extrabold">
                        Choose Your Adventure
                    </h2>
                </div>

                <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {[
                        ["🏖️", "Beach Escapes", "Relax beside beautiful coastlines."],
                        ["🏔️", "Mountain Trails", "Discover nature and adventure."],
                        ["🏙️", "City Explorations", "Experience culture and city life."],
                        ["🚢", "Luxury Cruises", "Enjoy unforgettable journeys at sea."],
                    ].map(([icon, title, description]) => (
                        <div key={title} className="rounded-2xl bg-white p-7 shadow-sm transition hover:-translate-y-2 hover:shadow-lg">
                            <span className="text-4xl">{icon}</span>
                            <h3 className="mt-5 text-lg font-bold">{title}</h3>
                            <p className="mt-3 text-sm leading-7 text-gray-500">{description}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* About */}
            <section id="about" className="grid items-center gap-12 bg-[#075985] px-8 py-20 text-white lg:grid-cols-2 lg:px-20">
                <div>
                    <p className="text-sm font-bold uppercase tracking-widest text-[#FFB19F]">
                        About Wanderlust
                    </p>

                    <h2 className="mt-5 text-4xl font-extrabold leading-tight">
                        Making Every Journey Meaningful.
                    </h2>

                    <p className="mt-6 leading-8 text-sky-100/80">
                        We believe travel is more than visiting new places.
                        It is about discovering cultures, meeting people
                        and creating memories that stay with you forever.
                    </p>

                    <div className="mt-8 space-y-5">
                        {[
                            "Handpicked destinations and experiences",
                            "Flexible travel inspiration",
                            "Unique journeys for every traveller",
                            "Memorable experiences around the world",
                        ].map((item) => (
                            <p key={item} className="flex items-center gap-3">
                                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 text-[#FFB19F]">✓</span>
                                {item}
                            </p>
                        ))}
                    </div>
                </div>

                <img
                    src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1000"
                    alt="Travel planning and adventure"
                    className="h-[420px] w-full rounded-3xl object-cover"
                />
            </section>

            {/* Travel CTA */}
            <section className="px-8 py-20">
                <div className="rounded-3xl bg-[#FFE4DC] px-8 py-16 text-center">
                    <p className="text-sm font-bold uppercase tracking-widest text-[#075985]">
                        Your Adventure Starts Here
                    </p>

                    <h2 className="mt-5 text-4xl font-extrabold">
                        Where Will You Go Next?
                    </h2>

                    <p className="mx-auto mt-5 max-w-xl leading-7 text-gray-600">
                        Let your curiosity guide you towards new places,
                        new experiences and unforgettable memories.
                    </p>

                    <button type="button" className="mt-8 rounded-full bg-[#FF8066] px-8 py-4 font-bold text-white">
                        Start Exploring
                    </button>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-[#062E46] px-8 py-12 text-center text-white">
                <h2 className="text-2xl font-extrabold">
                    WANDER<span className="text-[#FF8066]">LUST.</span>
                </h2>

                <p className="mt-3 text-sm text-sky-100/60">
                    Collect Moments. Discover The World.
                </p>

                <p className="mt-8 text-xs text-sky-100/40">
                    © 2026 WANDERLUST. All rights reserved.
                </p>
            </footer>

        </div>
    );
}

function FitnessWebsite() {
    return (
        <div className="min-h-screen bg-[#101010] text-white">

            {/* Announcement */}
            <div className="bg-[#C6FF00] px-6 py-3 text-center text-sm font-black tracking-wider text-black">
                YOUR STRONGEST SELF STARTS HERE. JOIN FITFORGE TODAY.
            </div>

            {/* Navbar */}
            <nav className="flex items-center justify-between border-b border-white/10 px-8 py-6">
                <h1 className="text-3xl font-black tracking-tighter">
                    FIT<span className="text-[#C6FF00]">FORGE.</span>
                </h1>

                <div className="hidden items-center gap-8 text-sm font-bold uppercase tracking-wider md:flex">
                    <a href="#programs" className="transition hover:text-[#C6FF00]">Programs</a>
                    <a href="#coaches" className="transition hover:text-[#C6FF00]">Coaches</a>
                    <a href="#about" className="transition hover:text-[#C6FF00]">About</a>
                </div>

                <button
                    type="button"
                    className="bg-[#C6FF00] px-6 py-3 text-sm font-black uppercase text-black transition hover:bg-white"
                >
                    Join Now
                </button>
            </nav>

            {/* Hero */}
            <section className="relative flex min-h-[650px] items-center overflow-hidden">
                <img
                    src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1800"
                    alt="Modern fitness gym"
                    className="absolute inset-0 h-full w-full object-cover opacity-40"
                />

                <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />

                <div className="relative z-10 max-w-3xl px-8 py-24 md:px-20">
                    <p className="mb-6 font-black uppercase tracking-[0.35em] text-[#C6FF00]">
                        Train Hard. Stay Relentless.
                    </p>

                    <h2 className="text-6xl font-black uppercase leading-[0.95] tracking-tighter md:text-8xl">
                        BUILT
                        <br />
                        NOT
                        <br />
                        <span className="text-[#C6FF00]">BORN.</span>
                    </h2>

                    <p className="mt-8 max-w-lg text-lg leading-8 text-gray-300">
                        More than a gym. A community built on discipline,
                        determination and the pursuit of becoming better every day.
                    </p>

                    <a
                        href="#programs"
                        className="mt-10 inline-flex items-center gap-3 bg-[#C6FF00] px-8 py-4 font-black uppercase tracking-wider text-black transition hover:bg-white"
                    >
                        Explore Programs <ArrowRight size={20} />
                    </a>
                </div>
            </section>

            {/* Stats */}
            <section className="grid grid-cols-2 border-y border-white/10 bg-[#191919] md:grid-cols-4">
                {[
                    ["2,500+", "Active Members"],
                    ["15+", "Expert Coaches"],
                    ["30+", "Weekly Classes"],
                    ["24/7", "Fitness Access"],
                ].map(([number, label]) => (
                    <div key={label} className="border-b border-white/10 px-6 py-10 text-center md:border-b-0 md:border-r">
                        <h3 className="text-4xl font-black text-[#C6FF00]">{number}</h3>
                        <p className="mt-2 text-xs font-bold uppercase tracking-widest text-gray-400">
                            {label}
                        </p>
                    </div>
                ))}
            </section>

            {/* Programs */}
            <section id="programs" className="px-8 py-24 md:px-20">
                <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">
                    <div>
                        <p className="font-black uppercase tracking-[0.3em] text-[#C6FF00]">
                            Find Your Strength
                        </p>
                        <h2 className="mt-4 text-5xl font-black uppercase tracking-tight md:text-6xl">
                            TRAIN YOUR WAY.
                        </h2>
                    </div>

                    <p className="max-w-md leading-7 text-gray-400">
                        From strength training to high-intensity workouts,
                        discover a program that matches your goals.
                    </p>
                </div>

                <div className="grid gap-6 md:grid-cols-3">
                    {[
                        {
                            title: "Strength Training",
                            description: "Build power, develop muscle and push your limits.",
                            image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=900",
                            number: "01",
                        },
                        {
                            title: "HIIT Workouts",
                            description: "Challenge your endurance with high-energy sessions.",
                            image: "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?w=900",
                            number: "02",
                        },
                        {
                            title: "Personal Training",
                            description: "Get expert guidance with a plan built around you.",
                            image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=900",
                            number: "03",
                        },
                    ].map((program) => (
                        <div key={program.number} className="group relative overflow-hidden bg-[#1D1D1D]">
                            <div className="h-72 overflow-hidden">
                                <img
                                    src={program.image}
                                    alt={program.title}
                                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                                />
                            </div>

                            <div className="p-7">
                                <p className="font-black text-[#C6FF00]">{program.number}</p>
                                <h3 className="mt-3 text-2xl font-black uppercase">{program.title}</h3>
                                <p className="mt-3 leading-7 text-gray-400">{program.description}</p>
                                <a href="#coaches" className="mt-6 inline-flex items-center gap-2 text-sm font-black uppercase text-[#C6FF00]">
                                    Discover More <ArrowRight size={16} />
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* About */}
            <section id="about" className="grid bg-[#C6FF00] text-black md:grid-cols-2">
                <div className="flex flex-col justify-center px-8 py-20 md:px-20">
                    <p className="font-black uppercase tracking-[0.3em]">The Fitforge Difference</p>

                    <h2 className="mt-5 text-5xl font-black uppercase leading-tight md:text-6xl">
                        NO SHORTCUTS.
                        <br />
                        JUST RESULTS.
                    </h2>

                    <p className="mt-7 max-w-lg leading-8 text-black/75">
                        We believe fitness is built through consistency.
                        Our training spaces, expert guidance and supportive
                        community help you stay focused on your goals.
                    </p>

                    <div className="mt-9 flex flex-wrap gap-4">
                        {["Expert Guidance", "Modern Equipment", "Supportive Community"].map((item) => (
                            <span key={item} className="border border-black/30 px-4 py-3 text-sm font-black uppercase">
                                {item}
                            </span>
                        ))}
                    </div>
                </div>

                <div className="min-h-[450px]">
                    <img
                        src="https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=1200"
                        alt="Athlete training"
                        className="h-full w-full object-cover"
                    />
                </div>
            </section>

            {/* Coaches */}
            <section id="coaches" className="px-8 py-24 md:px-20">
                <div className="mb-14 text-center">
                    <p className="font-black uppercase tracking-[0.3em] text-[#C6FF00]">
                        Meet The Team
                    </p>
                    <h2 className="mt-4 text-5xl font-black uppercase">
                        BUILT BY EXPERTS.
                    </h2>
                </div>

                <div className="grid gap-8 md:grid-cols-3">
                    {[
                        {
                            name: "Marcus Reed",
                            role: "Strength Coach",
                            image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=800",
                        },
                        {
                            name: "Olivia James",
                            role: "Fitness Trainer",
                            image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800",
                        },
                        {
                            name: "Daniel Carter",
                            role: "Performance Coach",
                            image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800",
                        },
                    ].map((coach) => (
                        <div key={coach.name}>
                            <div className="h-80 overflow-hidden bg-[#222]">
                                <img
                                    src={coach.image}
                                    alt={coach.name}
                                    className="h-full w-full object-cover transition duration-500 hover:scale-105"
                                />
                            </div>
                            <h3 className="mt-5 text-2xl font-black uppercase">{coach.name}</h3>
                            <p className="mt-2 font-bold uppercase tracking-widest text-[#C6FF00]">
                                {coach.role}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA */}
            <section className="bg-[#1B1B1B] px-8 py-24 text-center">
                <p className="font-black uppercase tracking-[0.3em] text-[#C6FF00]">
                    Your Next Chapter Starts Now
                </p>

                <h2 className="mx-auto mt-6 max-w-4xl text-5xl font-black uppercase leading-tight md:text-7xl">
                    STOP WAITING.
                    <br />
                    START <span className="text-[#C6FF00]">FORGING.</span>
                </h2>

                <button
                    type="button"
                    className="mt-10 bg-[#C6FF00] px-10 py-5 font-black uppercase tracking-wider text-black transition hover:bg-white"
                >
                    Become a Member
                </button>
            </section>

            {/* Footer */}
            <footer className="flex flex-col justify-between gap-5 border-t border-white/10 px-8 py-10 md:flex-row md:items-center md:px-20">
                <h2 className="text-3xl font-black">
                    FIT<span className="text-[#C6FF00]">FORGE.</span>
                </h2>

                <p className="text-sm text-gray-500">
                    © 2026 FITFORGE. BUILT FOR THE RELENTLESS.
                </p>

                <p className="text-sm font-bold uppercase tracking-wider text-[#C6FF00]">
                    Stronger Every Day.
                </p>
            </footer>
        </div>
    );
}

function EventsWebsite() {
    return (
        <div className="min-h-screen bg-[#FAF5F0] text-[#49232F]">

            {/* Announcement */}
            <div className="bg-[#6D263D] px-6 py-3 text-center text-xs font-semibold uppercase tracking-[0.25em] text-white">
                MAKING EVERY MOMENT UNFORGETTABLE
            </div>

            {/* Navbar */}
            <nav className="flex items-center justify-between border-b border-[#E8DAD5] px-8 py-6 md:px-16">
                <h1 className="font-serif text-3xl font-bold tracking-tight">
                    everafter<span className="text-[#B97883]">.</span>
                </h1>

                <div className="hidden items-center gap-8 text-xs font-semibold uppercase tracking-[0.2em] md:flex">
                    <a href="#services" className="hover:text-[#B97883]">Services</a>
                    <a href="#stories" className="hover:text-[#B97883]">Our Stories</a>
                    <a href="#about" className="hover:text-[#B97883]">About</a>
                </div>

                <a
                    href="#contact"
                    className="border border-[#6D263D] px-5 py-3 text-xs font-bold uppercase tracking-wider transition hover:bg-[#6D263D] hover:text-white"
                >
                    Let's Plan
                </a>
            </nav>

            {/* Hero */}
            <section className="grid min-h-[650px] md:grid-cols-2">
                <div className="flex flex-col justify-center px-8 py-20 md:px-20">
                    <p className="text-xs font-bold uppercase tracking-[0.35em] text-[#B97883]">
                        Events Designed With Love
                    </p>

                    <h2 className="mt-7 font-serif text-6xl leading-[1.08] md:text-7xl">
                        Moments
                        <br />
                        Worth
                        <br />
                        <span className="italic text-[#B97883]">Remembering.</span>
                    </h2>

                    <p className="mt-7 max-w-md leading-8 text-[#795E61]">
                        From intimate celebrations to grand occasions,
                        we create beautiful experiences that stay with you forever.
                    </p>

                    <a
                        href="#services"
                        className="mt-9 inline-flex w-fit items-center gap-3 bg-[#6D263D] px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] text-white transition hover:bg-[#B97883]"
                    >
                        Explore Our Services <ArrowRight size={17} />
                    </a>
                </div>

                <div className="relative min-h-[450px]">
                    <img
                        src="https://images.unsplash.com/photo-1519741497674-611481863552?w=1400"
                        alt="Elegant wedding celebration"
                        className="absolute inset-0 h-full w-full object-cover"
                    />
                    <div className="absolute bottom-8 left-8 bg-[#FAF5F0] px-7 py-5">
                        <p className="font-serif text-2xl italic">Made for your moment.</p>
                    </div>
                </div>
            </section>

            {/* Intro */}
            <section className="bg-[#EEDFE0] px-8 py-24 text-center md:px-32">
                <p className="text-xs font-bold uppercase tracking-[0.35em] text-[#9B5869]">
                    A Little About Us
                </p>

                <h2 className="mx-auto mt-6 max-w-4xl font-serif text-4xl leading-relaxed md:text-5xl">
                    We believe the best celebrations aren't just planned.
                    They're <span className="italic text-[#9B5869]">felt.</span>
                </h2>

                <p className="mx-auto mt-7 max-w-2xl leading-8 text-[#795E61]">
                    Our team brings together creativity, thoughtful details and
                    seamless planning to turn your vision into an experience worth sharing.
                </p>
            </section>

            {/* Services */}
            <section id="services" className="px-8 py-24 md:px-20">
                <div className="mb-14 text-center">
                    <p className="text-xs font-bold uppercase tracking-[0.35em] text-[#B97883]">
                        What We Create
                    </p>
                    <h2 className="mt-5 font-serif text-5xl">Celebrations, Your Way.</h2>
                </div>

                <div className="grid gap-7 md:grid-cols-3">
                    {[
                        {
                            title: "Weddings",
                            description: "Romantic celebrations filled with thoughtful details.",
                            image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=900",
                        },
                        {
                            title: "Private Events",
                            description: "Beautiful birthdays, anniversaries and intimate gatherings.",
                            image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=900",
                        },
                        {
                            title: "Corporate Events",
                            description: "Memorable professional gatherings and brand experiences.",
                            image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=900",
                        },
                    ].map((service, index) => (
                        <div key={service.title} className="group">
                            <div className="h-80 overflow-hidden">
                                <img
                                    src={service.image}
                                    alt={service.title}
                                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                                />
                            </div>

                            <p className="mt-6 text-xs font-bold tracking-widest text-[#B97883]">
                                0{index + 1}
                            </p>

                            <h3 className="mt-2 font-serif text-3xl">{service.title}</h3>

                            <p className="mt-3 leading-7 text-[#795E61]">
                                {service.description}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Quote */}
            <section className="bg-[#6D263D] px-8 py-24 text-center text-white">
                <p className="text-xs font-bold uppercase tracking-[0.35em] text-[#E8B8BE]">
                    Our Philosophy
                </p>

                <h2 className="mx-auto mt-7 max-w-4xl font-serif text-4xl leading-relaxed md:text-6xl">
                    "The magic is in the details, and the memories are in the moments."
                </h2>

                <p className="mt-7 text-sm uppercase tracking-[0.25em] text-[#E8B8BE]">
                    — The Everafter Team
                </p>
            </section>

            {/* Gallery */}
            <section id="stories" className="px-8 py-24 md:px-20">
                <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.35em] text-[#B97883]">
                            The Gallery
                        </p>
                        <h2 className="mt-4 font-serif text-5xl">A Glimpse of Everafter.</h2>
                    </div>

                    <p className="max-w-sm leading-7 text-[#795E61]">
                        Every event tells a story. Here are a few moments
                        we've had the joy of bringing to life.
                    </p>
                </div>

                <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                    {[
                        "photo-1519225421980-715cb0215aed",
                        "photo-1519167758481-83f550bb49b3",
                        "photo-1511795409834-ef04bbd61622",
                        "photo-1519741497674-611481863552",
                    ].map((photo, index) => (
                        <div
                            key={photo}
                            className={`overflow-hidden ${index % 2 === 1 ? "mt-10" : ""}`}
                        >
                            <img
                                src={`https://images.unsplash.com/${photo}?w=700`}
                                alt="Event gallery"
                                className="h-64 w-full object-cover transition duration-500 hover:scale-105 md:h-80"
                            />
                        </div>
                    ))}
                </div>
            </section>

            {/* About */}
            <section id="about" className="grid bg-[#EEDFE0] md:grid-cols-2">
                <div className="min-h-[450px]">
                    <img
                        src="https://images.unsplash.com/photo-1507504031003-b417219a0fde?w=1200"
                        alt="Event planning and decoration"
                        className="h-full w-full object-cover"
                    />
                </div>

                <div className="flex flex-col justify-center px-8 py-20 md:px-20">
                    <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#9B5869]">
                        Thoughtfully Planned
                    </p>

                    <h2 className="mt-5 font-serif text-5xl leading-tight">
                        Your Vision.
                        <br />
                        Our Passion.
                    </h2>

                    <p className="mt-7 leading-8 text-[#795E61]">
                        We take care of the details, coordination and creative
                        planning so you can be fully present for the moments that matter.
                    </p>

                    <div className="mt-8 space-y-4">
                        {[
                            "Personalised event concepts",
                            "Creative styling and decor",
                            "Seamless event coordination",
                        ].map((item) => (
                            <p key={item} className="flex items-center gap-3 font-semibold">
                                <span className="h-2 w-2 rounded-full bg-[#B97883]" />
                                {item}
                            </p>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact */}
            <section id="contact" className="px-8 py-24 text-center">
                <p className="text-xs font-bold uppercase tracking-[0.35em] text-[#B97883]">
                    Let's Create Something Beautiful
                </p>

                <h2 className="mx-auto mt-6 max-w-3xl font-serif text-5xl leading-tight md:text-6xl">
                    Your next unforgettable moment starts here.
                </h2>

                <p className="mx-auto mt-6 max-w-xl leading-8 text-[#795E61]">
                    Every beautiful event begins with an idea.
                    We'd love to help bring yours to life.
                </p>

                <button
                    type="button"
                    className="mt-9 bg-[#6D263D] px-10 py-5 text-xs font-bold uppercase tracking-[0.2em] text-white transition hover:bg-[#B97883]"
                >
                    Start Your Story
                </button>
            </section>

            {/* Footer */}
            <footer className="bg-[#49232F] px-8 py-12 text-white md:px-20">
                <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
                    <div>
                        <h2 className="font-serif text-4xl font-bold">
                            everafter<span className="text-[#D99AA4]">.</span>
                        </h2>
                        <p className="mt-3 text-sm text-[#E8B8BE]">
                            Thoughtful events. Beautiful memories.
                        </p>
                    </div>

                    <p className="text-xs uppercase tracking-widest text-[#E8B8BE]">
                        © 2026 EVERAFTER EVENTS. ALL RIGHTS RESERVED.
                    </p>
                </div>
            </footer>
        </div>
    );
}

function PhotographyWebsite() {
    return (
        <div className="min-h-screen bg-[#080808] text-white">

            {/* Navbar */}
            <nav className="flex items-center justify-between border-b border-white/10 px-8 py-7 md:px-16">
                <h1 className="text-2xl font-light uppercase tracking-[0.3em]">
                    LENS <span className="text-gray-500">&</span> LIGHT
                </h1>

                <div className="hidden items-center gap-9 text-xs uppercase tracking-[0.2em] text-gray-400 md:flex">
                    <a href="#portfolio" className="hover:text-white">Portfolio</a>
                    <a href="#about" className="hover:text-white">About</a>
                    <a href="#collections" className="hover:text-white">Collections</a>
                </div>

                <a href="#contact" className="border border-white/40 px-5 py-3 text-xs uppercase tracking-widest transition hover:bg-white hover:text-black">
                    Contact
                </a>
            </nav>

            {/* Hero */}
            <section className="relative flex min-h-[750px] items-center justify-center overflow-hidden text-center">
                <img
                    src="https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=1800"
                    alt="Atmospheric landscape photography"
                    className="absolute inset-0 h-full w-full object-cover opacity-45"
                />

                <div className="absolute inset-0 bg-black/35" />

                <div className="relative z-10 px-6">
                    <p className="text-xs uppercase tracking-[0.5em] text-gray-300">
                        Photography · Stories · Perspective
                    </p>

                    <h2 className="mt-8 text-6xl font-light uppercase tracking-[0.12em] md:text-8xl">
                        SEE THE
                        <br />
                        <span className="font-serif italic">Unseen.</span>
                    </h2>

                    <p className="mx-auto mt-8 max-w-xl text-sm leading-8 tracking-wide text-gray-300">
                        Every frame holds a feeling. Every photograph tells a story.
                        Discover the world through a different lens.
                    </p>

                    <a
                        href="#portfolio"
                        className="mt-10 inline-block border border-white px-9 py-4 text-xs uppercase tracking-[0.25em] transition hover:bg-white hover:text-black"
                    >
                        Explore Portfolio
                    </a>
                </div>
            </section>

            {/* Intro */}
            <section className="px-8 py-24 text-center md:px-32">
                <p className="text-xs uppercase tracking-[0.4em] text-gray-500">
                    The Art of Observation
                </p>

                <h2 className="mx-auto mt-7 max-w-4xl font-serif text-4xl leading-relaxed md:text-5xl">
                    Photography is not just about what you see.
                    It's about what you <span className="italic text-gray-400">feel.</span>
                </h2>

                <p className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-gray-400">
                    Through light, composition and perspective, we capture
                    fleeting moments and transform them into timeless visual stories.
                </p>
            </section>

            {/* Portfolio */}
            <section id="portfolio" className="px-6 py-16 md:px-16">
                <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
                    <div>
                        <p className="text-xs uppercase tracking-[0.4em] text-gray-500">
                            Selected Work · 2026
                        </p>
                        <h2 className="mt-4 text-5xl font-light uppercase tracking-widest">
                            The Portfolio
                        </h2>
                    </div>

                    <p className="max-w-sm text-sm leading-7 text-gray-400">
                        A collection of moments, places and people,
                        captured through a creative perspective.
                    </p>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                    <div className="overflow-hidden md:row-span-2">
                        <img
                            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=900"
                            alt="Portrait photography"
                            className="h-full min-h-[450px] w-full object-cover transition duration-700 hover:scale-105"
                        />
                    </div>

                    <div className="overflow-hidden">
                        <img
                            src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=900"
                            alt="Landscape photography"
                            className="h-64 w-full object-cover transition duration-700 hover:scale-105"
                        />
                    </div>

                    <div className="overflow-hidden">
                        <img
                            src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=900"
                            alt="Camera photography"
                            className="h-64 w-full object-cover transition duration-700 hover:scale-105"
                        />
                    </div>

                    <div className="overflow-hidden">
                        <img
                            src="https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=900"
                            alt="Nature photography"
                            className="h-64 w-full object-cover transition duration-700 hover:scale-105"
                        />
                    </div>

                    <div className="overflow-hidden">
                        <img
                            src="https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=900"
                            alt="Night sky photography"
                            className="h-64 w-full object-cover transition duration-700 hover:scale-105"
                        />
                    </div>
                </div>
            </section>

            {/* Collections */}
            <section id="collections" className="bg-[#151515] px-8 py-24 md:px-16">
                <div className="mb-14 text-center">
                    <p className="text-xs uppercase tracking-[0.4em] text-gray-500">
                        Explore The Work
                    </p>
                    <h2 className="mt-5 text-5xl font-light uppercase tracking-widest">
                        Collections
                    </h2>
                </div>

                <div className="grid gap-10 md:grid-cols-3">
                    {[
                        {
                            title: "Portraits",
                            description: "People, personalities and authentic expressions.",
                            image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800",
                        },
                        {
                            title: "Landscapes",
                            description: "Natural beauty, distant horizons and quiet places.",
                            image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800",
                        },
                        {
                            title: "Lifestyle",
                            description: "Everyday moments captured with intention.",
                            image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800",
                        },
                    ].map((collection) => (
                        <div key={collection.title}>
                            <div className="h-80 overflow-hidden">
                                <img
                                    src={collection.image}
                                    alt={collection.title}
                                    className="h-full w-full object-cover transition duration-700 hover:scale-105"
                                />
                            </div>

                            <h3 className="mt-6 text-2xl font-light uppercase tracking-widest">
                                {collection.title}
                            </h3>

                            <p className="mt-3 text-sm leading-7 text-gray-400">
                                {collection.description}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* About */}
            <section id="about" className="grid md:grid-cols-2">
                <div className="min-h-[500px]">
                    <img
                        src="https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=1200"
                        alt="Photographer working with a camera"
                        className="h-full w-full object-cover"
                    />
                </div>

                <div className="flex flex-col justify-center px-8 py-20 md:px-20">
                    <p className="text-xs uppercase tracking-[0.4em] text-gray-500">
                        Behind The Lens
                    </p>

                    <h2 className="mt-6 text-5xl font-light uppercase leading-tight tracking-wider">
                        The Eye
                        <br />
                        Behind
                        <br />
                        The Frame.
                    </h2>

                    <p className="mt-8 text-sm leading-8 text-gray-400">
                        With a passion for visual storytelling, we explore
                        the beauty of ordinary moments and extraordinary places.
                        Our approach combines creativity, patience and a deep
                        appreciation for natural light.
                    </p>

                    <p className="mt-5 text-sm leading-8 text-gray-400">
                        Every project is an opportunity to create something
                        meaningful, personal and timeless.
                    </p>
                </div>
            </section>

            {/* Contact */}
            <section id="contact" className="bg-[#F1F1F1] px-8 py-28 text-center text-black">
                <p className="text-xs uppercase tracking-[0.4em] text-gray-500">
                    Have a Story to Tell?
                </p>

                <h2 className="mx-auto mt-7 max-w-4xl font-light text-5xl uppercase leading-tight tracking-widest md:text-6xl">
                    Let's Create Something Timeless.
                </h2>

                <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-gray-600">
                    From portraits and editorial projects to special occasions,
                    let's create images that stay with you.
                </p>

                <button
                    type="button"
                    className="mt-10 border border-black px-10 py-5 text-xs uppercase tracking-[0.25em] transition hover:bg-black hover:text-white"
                >
                    Get In Touch
                </button>
            </section>

            {/* Footer */}
            <footer className="flex flex-col justify-between gap-5 px-8 py-10 md:flex-row md:items-center md:px-16">
                <h2 className="text-xl font-light uppercase tracking-[0.3em]">
                    LENS <span className="text-gray-500">&</span> LIGHT
                </h2>

                <p className="text-xs uppercase tracking-widest text-gray-500">
                    © 2026 LENS & LIGHT. ALL RIGHTS RESERVED.
                </p>

                <p className="text-xs uppercase tracking-widest text-gray-500">
                    Stories Through Light.
                </p>
            </footer>
        </div>
    );
}

function NonProfitWebsite() {
    return (
        <div className="min-h-screen bg-[#FAF7EF] text-[#294735]">

            {/* Announcement */}
            <div className="bg-[#E88745] px-6 py-3 text-center text-xs font-bold uppercase tracking-widest text-white">
                TOGETHER, WE CAN MAKE A DIFFERENCE.
            </div>

            {/* Navbar */}
            <nav className="flex items-center justify-between border-b border-[#E5E1D5] px-8 py-6 md:px-16">
                <h1 className="text-2xl font-black tracking-tight">
                    HOPE<span className="text-[#E88745]">.</span>
                    <span className="ml-1 text-sm font-medium tracking-widest">FOUNDATION</span>
                </h1>

                <div className="hidden items-center gap-8 text-xs font-bold uppercase tracking-widest md:flex">
                    <a href="#about" className="hover:text-[#E88745]">About</a>
                    <a href="#causes" className="hover:text-[#E88745]">Our Causes</a>
                    <a href="#impact" className="hover:text-[#E88745]">Our Impact</a>
                    <a href="#volunteer" className="hover:text-[#E88745]">Volunteer</a>
                </div>

                <a
                    href="#donate"
                    className="bg-[#294735] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#E88745]"
                >
                    Support Us
                </a>
            </nav>

            {/* Hero */}
            <section className="grid min-h-[650px] md:grid-cols-2">
                <div className="flex flex-col justify-center px-8 py-20 md:px-20">
                    <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#E88745]">
                        Small Actions. Lasting Change.
                    </p>

                    <h2 className="mt-7 text-6xl font-black leading-[1.05] tracking-tight md:text-7xl">
                        HOPE
                        <br />
                        GROWS
                        <br />
                        <span className="font-serif italic text-[#E88745]">Together.</span>
                    </h2>

                    <p className="mt-8 max-w-lg text-base leading-8 text-[#687B68]">
                        We work alongside communities to create opportunities,
                        support vulnerable families and build a brighter future for everyone.
                    </p>

                    <div className="mt-9 flex flex-wrap gap-4">
                        <a
                            href="#causes"
                            className="bg-[#294735] px-8 py-4 text-xs font-bold uppercase tracking-widest text-white transition hover:bg-[#E88745]"
                        >
                            Explore Our Work
                        </a>

                        <a
                            href="#about"
                            className="border border-[#294735] px-8 py-4 text-xs font-bold uppercase tracking-widest transition hover:bg-[#294735] hover:text-white"
                        >
                            Our Mission
                        </a>
                    </div>
                </div>

                <div className="relative min-h-[450px]">
                    <img
                        src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=1400"
                        alt="Community children smiling together"
                        className="absolute inset-0 h-full w-full object-cover"
                    />

                    <div className="absolute bottom-8 left-8 bg-[#FAF7EF] p-6 shadow-lg">
                        <p className="text-3xl font-black text-[#294735]">One World.</p>
                        <p className="mt-1 text-sm text-[#E88745]">Many Reasons to Hope.</p>
                    </div>
                </div>
            </section>

            {/* Mission */}
            <section id="about" className="bg-[#E9EBDD] px-8 py-24 text-center md:px-32">
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#E88745]">
                    Why We Exist
                </p>

                <h2 className="mx-auto mt-6 max-w-4xl font-serif text-4xl leading-relaxed md:text-5xl">
                    A better world begins when we choose to care for one another.
                </h2>

                <p className="mx-auto mt-7 max-w-2xl leading-8 text-[#687B68]">
                    Hope Foundation believes that every individual deserves
                    access to opportunity, dignity and a chance to thrive.
                    We bring people together to turn compassion into meaningful action.
                </p>
            </section>

            {/* Impact Statistics */}
            <section id="impact" className="bg-[#294735] px-8 py-20 text-white md:px-16">
                <div className="mb-14 text-center">
                    <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#E88745]">
                        Change in Action
                    </p>

                    <h2 className="mt-4 font-serif text-5xl">
                        Every Effort Matters.
                    </h2>
                </div>

                <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
                    {[
                        ["12,000+", "Lives Supported"],
                        ["45+", "Community Projects"],
                        ["800+", "Active Volunteers"],
                        ["18", "Communities Reached"],
                    ].map(([number, label]) => (
                        <div key={label} className="text-center">
                            <h3 className="text-4xl font-black text-[#F1A66F] md:text-5xl">
                                {number}
                            </h3>

                            <p className="mt-3 text-xs font-bold uppercase tracking-widest text-[#D5DFD3]">
                                {label}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Causes */}
            <section id="causes" className="px-8 py-24 md:px-20">
                <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#E88745]">
                            Where We Focus
                        </p>

                        <h2 className="mt-4 font-serif text-5xl">
                            Causes That Matter.
                        </h2>
                    </div>

                    <p className="max-w-md leading-7 text-[#687B68]">
                        We focus on the essentials that help communities
                        build stronger, healthier and more hopeful futures.
                    </p>
                </div>

                <div className="grid gap-7 md:grid-cols-3">
                    {[
                        {
                            title: "Education For All",
                            description: "Helping children access learning opportunities and educational resources.",
                            image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=900",
                        },
                        {
                            title: "Community Health",
                            description: "Supporting access to healthcare, awareness and essential wellbeing services.",
                            image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=900",
                        },
                        {
                            title: "Food & Essentials",
                            description: "Working with communities to support families facing difficult circumstances.",
                            image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=900",
                        },
                    ].map((cause, index) => (
                        <div key={cause.title} className="group overflow-hidden bg-white shadow-sm">
                            <div className="h-64 overflow-hidden">
                                <img
                                    src={cause.image}
                                    alt={cause.title}
                                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                                />
                            </div>

                            <div className="p-7">
                                <p className="text-xs font-bold tracking-widest text-[#E88745]">
                                    OUR CAUSE · 0{index + 1}
                                </p>

                                <h3 className="mt-3 font-serif text-2xl">
                                    {cause.title}
                                </h3>

                                <p className="mt-4 text-sm leading-7 text-[#687B68]">
                                    {cause.description}
                                </p>

                                <a
                                    href="#donate"
                                    className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#294735] transition hover:text-[#E88745]"
                                >
                                    Support This Cause <ArrowRight size={16} />
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Community Story */}
            <section className="grid bg-[#E9EBDD] md:grid-cols-2">
                <div className="min-h-[450px]">
                    <img
                        src="https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=1200"
                        alt="Volunteers working together"
                        className="h-full w-full object-cover"
                    />
                </div>

                <div className="flex flex-col justify-center px-8 py-20 md:px-20">
                    <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#E88745]">
                        Stronger Together
                    </p>

                    <h2 className="mt-5 font-serif text-5xl leading-tight">
                        Real Change.
                        <br />
                        Real People.
                    </h2>

                    <p className="mt-7 leading-8 text-[#687B68]">
                        Behind every initiative is a community of people
                        who believe that change is possible. Through
                        partnerships, volunteers and local action,
                        we work towards a future where nobody is left behind.
                    </p>

                    <div className="mt-8 space-y-4">
                        {[
                            "Community-led initiatives",
                            "Long-term sustainable support",
                            "People-powered partnerships",
                        ].map((item) => (
                            <p key={item} className="flex items-center gap-3 font-semibold">
                                <span className="h-2 w-2 rounded-full bg-[#E88745]" />
                                {item}
                            </p>
                        ))}
                    </div>
                </div>
            </section>

            {/* Volunteer */}
            <section id="volunteer" className="px-8 py-24 text-center md:px-20">
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#E88745]">
                    Be Part of Something Bigger
                </p>

                <h2 className="mx-auto mt-6 max-w-3xl font-serif text-5xl leading-tight">
                    Your Time Can Change Someone's Tomorrow.
                </h2>

                <p className="mx-auto mt-6 max-w-xl leading-8 text-[#687B68]">
                    Whether you volunteer, share your skills or spread awareness,
                    every contribution helps create a more caring world.
                </p>

                <button
                    type="button"
                    className="mt-9 bg-[#294735] px-10 py-5 text-xs font-bold uppercase tracking-widest text-white transition hover:bg-[#E88745]"
                >
                    Become a Volunteer
                </button>
            </section>

            {/* Donation CTA */}
            <section id="donate" className="bg-[#E88745] px-8 py-24 text-center text-white">
                <p className="text-xs font-bold uppercase tracking-[0.3em]">
                    Give Hope a Chance
                </p>

                <h2 className="mx-auto mt-6 max-w-4xl font-serif text-5xl leading-tight md:text-6xl">
                    Together, We Can Make Tomorrow Brighter.
                </h2>

                <p className="mx-auto mt-6 max-w-xl leading-8 text-white/90">
                    Your support helps us continue our work and reach
                    more people with opportunities, care and hope.
                </p>

                <button
                    type="button"
                    className="mt-10 bg-[#294735] px-10 py-5 text-xs font-bold uppercase tracking-widest text-white transition hover:bg-white hover:text-[#294735]"
                >
                    Make a Difference
                </button>
            </section>

            {/* Footer */}
            <footer className="bg-[#203A2B] px-8 py-12 text-white md:px-20">
                <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
                    <div>
                        <h2 className="text-3xl font-black">
                            HOPE<span className="text-[#E88745]">.</span>
                        </h2>

                        <p className="mt-3 text-sm text-[#C6D3C4]">
                            Building a better tomorrow, together.
                        </p>
                    </div>

                    <p className="text-xs uppercase tracking-widest text-[#C6D3C4]">
                        © 2026 HOPE FOUNDATION. ALL RIGHTS RESERVED.
                    </p>
                </div>
            </footer>
        </div>
    );
}

export default function TemplateDetails() {
    const { slug } = useParams();
    const design = designs[slug];

    if (!design) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center bg-[#050B18] text-white">
                <h1 className="text-3xl font-bold">Template Not Found</h1>
                <Link to="/templates" className="mt-5 text-cyan-400">
                    Back to Templates
                </Link>
            </div>
        );
    }

    const isShop = slug === "e-commerce";
    const isRestaurant = slug === "restaurant";
    const isPortfolio = slug === "portfolio";
    const isBusiness = slug === "business";
    const isEducation = slug === "education";
    const isHealthcare = slug === "healthcare";
    const isRealEstate = slug === "real-estate";
    const isTravel = slug === "travel";
    const isFitness = slug === "fitness";
    const isEvents = slug === "events";
    const isPhotography = slug === "photography";
    const isNonProfit = slug === "non-profit";

    if (isRestaurant) {
    return (
        <>
            <div className="flex items-center justify-between border-b border-gray-200 bg-white px-6 py-4 shadow-sm">
    <Link
        to="/templates"
        className="inline-flex items-center gap-2 rounded-lg border-2 border-gray-300 bg-gray-50 px-5 py-3 text-sm font-bold text-gray-900 shadow-sm transition-all hover:border-[#B28B63] hover:bg-[#F5EEE5] hover:text-[#8C542D]"
    >
        <span className="text-lg">←</span>
        Back to Gallery
    </Link>

    <span className="text-xs font-semibold tracking-wider text-gray-500">
        BRIEFREADY · RESTAURANT INSPIRATION
    </span>
</div>

            <RestaurantWebsite />
        </>
    );
}

if (isShop) {
    return (
        <>
            <div className="flex items-center justify-between border-b border-gray-200 bg-white px-6 py-4 shadow-sm">
    <Link
        to="/templates"
        className="inline-flex items-center gap-2 rounded-lg border-2 border-gray-300 bg-gray-50 px-5 py-3 text-sm font-bold text-gray-900 shadow-sm transition-all hover:border-[#B28B63] hover:bg-[#F5EEE5] hover:text-[#8C542D]"
    >
        <span className="text-lg">←</span>
        Back to Gallery
    </Link>

    <span className="text-xs font-semibold tracking-wider text-gray-500">
        BRIEFREADY · E-COMMERCE INSPIRATION
    </span>
</div>

            <EcommerceWebsite />
        </>
    );
}

if (isPortfolio) {
    return (
        <>
            <div className="flex items-center justify-between border-b border-gray-200 bg-white px-6 py-4 shadow-sm">
                <Link
                    to="/templates"
                    className="inline-flex items-center gap-2 rounded-lg border-2 border-gray-300 bg-gray-50 px-5 py-3 text-sm font-bold text-gray-900 shadow-sm transition-all hover:border-[#3155E7] hover:bg-[#EDEFFF] hover:text-[#3155E7]"
                >
                    <span className="text-lg">←</span>
                    Back to Gallery
                </Link>

                <span className="text-xs font-semibold tracking-wider text-gray-500">
                    BRIEFREADY · PORTFOLIO INSPIRATION
                </span>
            </div>

            <PortfolioWebsite />
        </>
    );
}

if (isBusiness) {
    return (
        <>
            <div className="flex items-center justify-between border-b border-gray-200 bg-white px-6 py-4 shadow-sm">
                <Link
                    to="/templates"
                    className="inline-flex items-center gap-2 rounded-lg border-2 border-gray-300 bg-gray-50 px-5 py-3 text-sm font-bold text-gray-900 shadow-sm transition-all hover:border-[#159BD7] hover:bg-[#EAF7FC] hover:text-[#159BD7]"
                >
                    <span className="text-lg">←</span>
                    Back to Gallery
                </Link>

                <span className="text-xs font-semibold tracking-wider text-gray-500">
                    BRIEFREADY · BUSINESS INSPIRATION
                </span>
            </div>

            <BusinessWebsite />
        </>
    );
}

if (isEducation) {
    return (
        <>
            {/* Back to Gallery button */}
            <div className="flex items-center justify-between border-b border-gray-200 bg-white px-6 py-4 shadow-sm">
                <Link
                    to="/templates"
                    className="inline-flex items-center gap-2 rounded-lg border-2 border-gray-300 bg-gray-50 px-5 py-3 text-sm font-bold text-gray-900 shadow-sm transition-all hover:border-[#4F8FF7] hover:bg-blue-50 hover:text-[#4F8FF7]"
                >
                    <span className="text-lg">←</span>
                    Back to Gallery
                </Link>

                <span className="text-xs font-semibold tracking-wider text-gray-500">
                    BRIEFREADY · EDUCATION INSPIRATION
                </span>
            </div>

            <EducationWebsite />
        </>
    );
}

if (isHealthcare) {
    return (
        <>
            <div className="flex items-center justify-between border-b border-gray-200 bg-white px-6 py-4 shadow-sm">
                <Link
                    to="/templates"
                    className="inline-flex items-center gap-2 rounded-lg border-2 border-gray-300 bg-gray-50 px-5 py-3 text-sm font-bold text-gray-900 shadow-sm transition-all hover:border-[#0F766E] hover:bg-teal-50 hover:text-[#0F766E]"
                >
                    <span className="text-lg">←</span>
                    Back to Gallery
                </Link>

                <span className="text-xs font-semibold tracking-wider text-gray-500">
                    BRIEFREADY · HEALTHCARE INSPIRATION
                </span>
            </div>

            <HealthcareWebsite />
        </>
    );
}

if (isRealEstate) {
    return (
        <>
            <div className="flex items-center justify-between border-b border-gray-200 bg-white px-6 py-4 shadow-sm">
                <Link
                    to="/templates"
                    className="inline-flex items-center gap-2 rounded-lg border-2 border-gray-300 bg-gray-50 px-5 py-3 text-sm font-bold text-gray-900 shadow-sm transition-all hover:border-[#174D3C] hover:bg-green-50 hover:text-[#174D3C]"
                >
                    <span className="text-lg">←</span>
                    Back to Gallery
                </Link>

                <span className="text-xs font-semibold tracking-wider text-gray-500">
                    BRIEFREADY · REAL ESTATE INSPIRATION
                </span>
            </div>

            <RealEstateWebsite />
        </>
    );
}

if (isTravel) {
    return (
        <>
            <div className="flex items-center justify-between border-b border-gray-200 bg-white px-6 py-4 shadow-sm">
                <Link
                    to="/templates"
                    className="inline-flex items-center gap-2 rounded-lg border-2 border-gray-300 bg-gray-50 px-5 py-3 text-sm font-bold text-gray-900 shadow-sm transition-all hover:border-[#075985] hover:bg-sky-50 hover:text-[#075985]"
                >
                    <span className="text-lg">←</span>
                    Back to Gallery
                </Link>

                <span className="text-xs font-semibold tracking-wider text-gray-500">
                    BRIEFREADY · TRAVEL INSPIRATION
                </span>
            </div>

            <TravelWebsite />
        </>
    );
}

if (isFitness) {
    return (
        <>
            <div className="flex items-center justify-between border-b border-gray-200 bg-white px-6 py-4 shadow-sm">
                <Link
                    to="/templates"
                    className="inline-flex items-center gap-2 rounded-lg border-2 border-gray-300 bg-gray-50 px-5 py-3 text-sm font-bold text-gray-900 shadow-sm transition-all hover:border-[#C6FF00] hover:bg-lime-50 hover:text-black"
                >
                    <span className="text-lg">←</span>
                    Back to Gallery
                </Link>

                <span className="text-xs font-semibold tracking-wider text-gray-500">
                    BRIEFREADY · FITNESS INSPIRATION
                </span>
            </div>

            <FitnessWebsite />
        </>
    );
}

if (isEvents) {
    return (
        <>
            <div className="flex items-center justify-between border-b border-gray-200 bg-white px-6 py-4 shadow-sm">
                <Link
                    to="/templates"
                    className="inline-flex items-center gap-2 rounded-lg border-2 border-gray-300 bg-gray-50 px-5 py-3 text-sm font-bold text-gray-900 shadow-sm transition-all hover:border-[#B97883] hover:bg-rose-50 hover:text-[#6D263D]"
                >
                    <span className="text-lg">←</span>
                    Back to Gallery
                </Link>

                <span className="text-xs font-semibold tracking-wider text-gray-500">
                    BRIEFREADY · EVENTS INSPIRATION
                </span>
            </div>

            <EventsWebsite />
        </>
    );
}

if (isPhotography) {
    return (
        <>
            <div className="flex items-center justify-between border-b border-gray-200 bg-white px-6 py-4 shadow-sm">
                <Link
                    to="/templates"
                    className="inline-flex items-center gap-2 rounded-lg border-2 border-gray-300 bg-gray-50 px-5 py-3 text-sm font-bold text-gray-900 shadow-sm transition-all hover:border-gray-800 hover:bg-gray-100 hover:text-black"
                >
                    <span className="text-lg">←</span>
                    Back to Gallery
                </Link>

                <span className="text-xs font-semibold tracking-wider text-gray-500">
                    BRIEFREADY · PHOTOGRAPHY INSPIRATION
                </span>
            </div>

            <PhotographyWebsite />
        </>
    );
}

if (isNonProfit) {
    return (
        <>
            <div className="flex items-center justify-between border-b border-gray-200 bg-white px-6 py-4 shadow-sm">
                <Link
                    to="/templates"
                    className="inline-flex items-center gap-2 rounded-lg border-2 border-gray-300 bg-gray-50 px-5 py-3 text-sm font-bold text-gray-900 shadow-sm transition-all hover:border-[#294735] hover:bg-green-50 hover:text-[#294735]"
                >
                    <span className="text-lg">←</span>
                    Back to Gallery
                </Link>

                <span className="text-xs font-semibold tracking-wider text-gray-500">
                    BRIEFREADY · NON-PROFIT INSPIRATION
                </span>
            </div>

            <NonProfitWebsite />
        </>
    );
}

  return (
      <main
          className="min-h-screen"
          style={{
              backgroundColor: design.background,
              color: design.text,
              fontFamily: isShop ? "Arial, sans-serif" : "inherit",
          }}
      >
          {/* Preview toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-4 bg-[#050B18] px-6 py-4 text-white">
              <Link
                    to="/templates"
                    className="text-sm font-semibold text-cyan-400 hover:text-cyan-300"
                >
                    ← Back to Gallery
                </Link>

                <span className="text-xs text-gray-400">
                    BriefReady · Website Preview
                </span>
            </div>

            {/* Website Navigation */}
            <nav className="flex items-center justify-between px-6 py-7 sm:px-12 lg:px-20">
                <h2
                    className="text-xl font-extrabold tracking-widest"
                    style={{ color: design.accent }}
                >
                    {design.name}
                </h2>

                <div className="hidden items-center gap-8 text-sm md:flex">
                    {design.sections.map((section) => (
                        <a
                            key={section}
                            href={`#${section.toLowerCase().replaceAll(" ", "-")}`}
                            className="opacity-75 transition hover:opacity-100"
                        >
                            {section}
                        </a>
                    ))}
                </div>

                <Menu className="md:hidden" />
            </nav>

            {/* Hero Section */}
            <section className="relative flex min-h-[530px] flex-col items-center justify-center overflow-hidden px-6 py-20 text-center">

                {isRestaurant && (
                    <div
                        className="absolute inset-0 opacity-10"
                        style={{
                            background:
                                "radial-gradient(circle at center, #D9A15B, transparent 65%)",
                        }}
                    />
                )}

                {isShop && (
                    <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-orange-200/50 blur-3xl" />
                )}

                {isPortfolio && (
                    <div
                        className="absolute -right-20 top-10 h-80 w-80 rounded-full blur-3xl"
                        style={{ backgroundColor: design.accent, opacity: 0.12 }}
                    />
                )}

                <div className="relative z-10 max-w-4xl">
                    <span
                        className="mb-6 inline-block text-xs font-bold uppercase tracking-[0.3em]"
                        style={{ color: design.accent }}
                    >
                        {isRestaurant
                            ? "Welcome to our restaurant"
                            : isShop
                                ? "Curated for you"
                                : isPortfolio
                                    ? "Hello, I'm Alex"
                                    : "Your trusted business partner"}
                    </span>

                    <h1 className="text-5xl font-extrabold leading-tight sm:text-7xl">
                        {design.subtitle}
                    </h1>

                    <p className="mx-auto mt-7 max-w-2xl text-base leading-8 opacity-70 sm:text-lg">
                        {design.description}
                    </p>

                    <button
                        className="mt-9 inline-flex items-center gap-3 rounded-lg px-7 py-4 text-sm font-bold transition hover:-translate-y-1"
                        style={{
                            backgroundColor: design.accent,
                            color: isShop ? "#FFFFFF" : "#101010",
                        }}
                    >
                        {design.button}
                        <ArrowRight size={18} />
                    </button>
                </div>
            </section>

            {/* Content Sections */}
            <section className="px-6 py-20 sm:px-12 lg:px-20">
                <div className="mx-auto max-w-6xl">

                    <div className="mb-14 text-center">
                        <span
                            className="text-xs font-bold uppercase tracking-widest"
                            style={{ color: design.accent }}
                        >
                            Discover More
                        </span>

                        <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
                            Explore What We Offer
                        </h2>
                    </div>

                    <div className="grid gap-6 md:grid-cols-3">
                        {design.sections.map((section, index) => (
                            <div
                                id={section.toLowerCase().replaceAll(" ", "-")}
                                key={section}
                                className="rounded-2xl border p-8 transition hover:-translate-y-2"
                                style={{
                                    borderColor: `${design.accent}40`,
                                    backgroundColor: isShop
                                        ? "#FFFFFF"
                                        : "rgba(255,255,255,0.04)",
                                }}
                            >
                                <span
                                    className="text-3xl font-extrabold"
                                    style={{ color: design.accent }}
                                >
                                    0{index + 1}
                                </span>

                                <h3 className="mt-6 text-xl font-bold">
                                    {section}
                                </h3>

                                <p className="mt-4 text-sm leading-7 opacity-65">
                                    {isRestaurant
                                        ? "Discover our carefully crafted experiences and everything that makes us special."
                                        : isShop
                                            ? "Explore our thoughtfully selected products and discover your next favourite."
                                            : isPortfolio
                                                ? "Explore my experience, creative work and the ideas behind each project."
                                                : "Learn how our expertise and solutions can help your business move forward."}
                                </p>

                                <ArrowUpRight
                                    className="mt-7"
                                    style={{ color: design.accent }}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Additional Showcase */}
            <section
                className="px-6 py-20 text-center sm:px-12"
                style={{
                    backgroundColor: isShop
                        ? "#EAE3D8"
                        : "rgba(255,255,255,0.035)",
                }}
            >
                <div className="mx-auto max-w-3xl">
                    {isShop ? (
                        <ShoppingBag
                            size={42}
                            className="mx-auto"
                            style={{ color: design.accent }}
                        />
                    ) : isRestaurant ? (
                        <Star
                            size={42}
                            className="mx-auto"
                            style={{ color: design.accent }}
                        />
                    ) : isPortfolio ? (
                        <BriefcaseBusiness
                            size={42}
                            className="mx-auto"
                            style={{ color: design.accent }}
                        />
                    ) : (
                        <Mail
                            size={42}
                            className="mx-auto"
                            style={{ color: design.accent }}
                        />
                    )}

                    <h2 className="mt-6 text-3xl font-bold">
                        {isRestaurant
                            ? "A Memorable Experience Awaits"
                            : isShop
                                ? "Find Something You'll Love"
                                : isPortfolio
                                    ? "Let's Create Something Together"
                                    : "Let's Build Your Future Together"}
                    </h2>

                    <p className="mt-5 text-sm leading-7 opacity-70">
                        {design.description}
                    </p>

                    <button
                        className="mt-8 rounded-lg px-7 py-4 text-sm font-bold"
                        style={{
                            backgroundColor: design.accent,
                            color: isShop ? "#FFFFFF" : "#101010",
                        }}
                    >
                        Get Started
                    </button>
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-white/10 px-6 py-9 text-center text-sm opacity-60">
                © 2026 {design.name}. All rights reserved.
            </footer>
        </main>
    );
}