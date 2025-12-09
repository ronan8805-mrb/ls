export default function ShippingPage() {
    return (
        <div className="container mx-auto px-6 py-24 max-w-4xl">
            <h1 className="font-serif text-4xl mb-12">Shipping & Delivery</h1>

            <div className="space-y-12">
                <section>
                    <h2 className="font-serif text-2xl text-luxe-gold mb-4">Global Reach</h2>
                    <p className="text-white/70">
                        We act as a hub for luxury goods. Most items are sourced and authenticated at our Dublin HQ before being dispatched to you.
                        For select ultra-high-value items, we offer direct secured courier service.
                    </p>
                </section>

                <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-white/5 p-8 border border-white/10">
                        <h3 className="font-serif text-xl mb-2">Ireland & UK</h3>
                        <p className="text-sm text-white/60 mb-4">Next Day Delivery via DPD/DHL Express</p>
                        <p className="text-luxe-gold">Free</p>
                    </div>
                    <div className="bg-white/5 p-8 border border-white/10">
                        <h3 className="font-serif text-xl mb-2">European Union</h3>
                        <p className="text-sm text-white/60 mb-4">1-3 Business Days via DHL Express</p>
                        <p className="text-luxe-gold">€25.00</p>
                    </div>
                    <div className="bg-white/5 p-8 border border-white/10">
                        <h3 className="font-serif text-xl mb-2">USA & Canada</h3>
                        <p className="text-sm text-white/60 mb-4">2-4 Business Days via FedEx/DHL</p>
                        <p className="text-luxe-gold">€45.00</p>
                    </div>
                    <div className="bg-white/5 p-8 border border-white/10">
                        <h3 className="font-serif text-xl mb-2">Rest of World</h3>
                        <p className="text-sm text-white/60 mb-4">3-5 Business Days</p>
                        <p className="text-luxe-gold">€65.00</p>
                    </div>
                </section>

                <section>
                    <h2 className="font-serif text-2xl text-luxe-gold mb-4">Customs & Duties</h2>
                    <p className="text-white/70">
                        For customers within the EU, there are no additional duties.
                        For international customers (USA, UAE, Asia), we handle all paperwork to ensure a smooth customs process.
                        Please note that import duties may apply depending on your local regulations.
                    </p>
                </section>
            </div>
        </div>
    );
}
