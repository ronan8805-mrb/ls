import Button from "@/components/ui/Button";

export default function ContactPage() {
    return (
        <div className="container mx-auto px-6 py-24 max-w-4xl">
            <h1 className="font-serif text-4xl mb-12 text-center">Contact Us</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-white/5 p-12 border border-white/10 backdrop-blur-sm">
                <div className="space-y-8">
                    <div>
                        <h3 className="uppercase text-xs tracking-widest text-white/50 mb-2">General Inquiries</h3>
                        <p className="text-xl">info@limitlesssourcing.com</p>
                    </div>
                    <div>
                        <h3 className="uppercase text-xs tracking-widest text-white/50 mb-2">WhatsApp / Phone</h3>
                        <p className="text-xl">+353 87 000 0000</p>
                    </div>
                    <div>
                        <h3 className="uppercase text-xs tracking-widest text-white/50 mb-2">Social</h3>
                        <p className="text-xl">@limitless.sourcing</p>
                    </div>
                </div>

                <form className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-xs uppercase tracking-widest text-white/50">Name</label>
                        <input type="text" className="w-full bg-black/50 border border-white/20 p-3 text-white focus:border-luxe-gold outline-none" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs uppercase tracking-widest text-white/50">Email</label>
                        <input type="email" className="w-full bg-black/50 border border-white/20 p-3 text-white focus:border-luxe-gold outline-none" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs uppercase tracking-widest text-white/50">Message</label>
                        <textarea rows={4} className="w-full bg-black/50 border border-white/20 p-3 text-white focus:border-luxe-gold outline-none" />
                    </div>
                    <Button className="w-full justify-center">Send Message</Button>
                </form>
            </div>
        </div>
    );
}
