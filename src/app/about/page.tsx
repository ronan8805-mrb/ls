import Image from "next/image";

export default function AboutPage() {
    return (
        <div className="container mx-auto px-6 py-24">
            <div className="max-w-4xl mx-auto text-center mb-16">
                <h1 className="font-serif text-5xl md:text-7xl mb-6">The Art of <span className="text-luxe-gold italic">Limitless</span></h1>
                <p className="text-xl text-white/60 font-light">
                    Born in Dublin, operating globally. We are the bridge between you and the world's most exclusive luxury assets.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                <div className="aspect-[4/5] bg-neutral-900 border border-white/5 relative">
                    <Image
                        src="/mission.jpg"
                        alt="Limitless Sourcing Showroom"
                        fill
                        className="object-cover"
                    />
                </div>
                <div className="space-y-6">
                    <h2 className="font-serif text-3xl">Our Mission</h2>
                    <p className="text-white/70 leading-relaxed">
                        At Limitless Sourcing, we believe that 'Sold Out' is just a challenge, not a finality.
                        Our team of dedicated personal shoppers maintains relationships with boutique managers
                        and private collectors across Paris, Milan, New York, and Dubai.
                    </p>
                    <p className="text-white/70 leading-relaxed">
                        Whether you are seeking a specific Hermès quota bag, a vintage Rolex reference,
                        or a limited edition streetwear piece, we source with speed, discretion, and a
                        guarantee of 100% authenticity.
                    </p>
                </div>
            </div>
        </div>
    );
}
