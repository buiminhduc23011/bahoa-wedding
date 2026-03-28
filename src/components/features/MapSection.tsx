import React, { useState } from 'react';
import { Section } from '../ui/Section';
import { Card } from '../ui/Card';
import { MapPin, Navigation, Calendar, Clock } from 'lucide-react';

export const MapSection: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'groom' | 'bride'>('groom');

    const locations = {
        groom: {
            title: "NHÀ TRAI",

            events: [
                {
                    name: "Tiệc mừng",
                    date: "Thứ Bảy, 11/04/2026",
                    lunarDate: "(24/02 Âm lịch)",
                    time: "16h30"
                },
                {
                    name: "Lễ Thành Hôn",
                    date: "Chủ Nhật, 12/04/2026",
                    lunarDate: "(25/02 Âm lịch)",
                    time: "10h30"
                }
            ],
            address: "Số nhà 55, Ngõ Nhà Thờ, Khu 2 (Thạch Sơn cũ), Xã Lâm Thao, Tỉnh Phú Thọ",
            landmark: "Gần nhà thờ giáo xứ Thạch Sơn",
            mapQuery: "21.3465490,105.2880616",
            googleMapsUrl: "https://www.google.com/maps?q=21.3465490,105.2880616"
        },
        bride: {
            title: "NHÀ GÁI",

            events: [
                {
                    name: "Lễ Ăn Hỏi",
                    date: "Thứ Bảy, 11/04/2026",
                    lunarDate: "(24/02 Âm lịch)",
                    time: "8h00: Ăn hỏi | 17h00: Tiệc mừng"
                },
                {
                    name: "Lễ Vu Quy",
                    date: "Chủ Nhật, 12/04/2026",
                    lunarDate: "(25/02 Âm lịch)",
                    time: "8h00"
                }
            ],
            address: "Số nhà 198, Thôn Phú Đa, Xã Hoài Đức, Thành phố Hà Nội",
            landmark: "Gần nhà văn hóa thôn Phú Đa",
            mapQuery: "21.0753874,105.6929049",
            googleMapsUrl: "https://www.google.com/maps?q=21.0753874,105.6929049"
        }
    };

    const current = locations[activeTab];

    return (
        <Section id="map-section" className="bg-neutral">
            <div className="text-center mb-12">
                <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-primary mb-3">Địa điểm</h2>

                <div className="flex justify-center gap-3 mt-8">
                    <button
                        onClick={() => setActiveTab('groom')}
                        className={`px-6 py-2.5 rounded-pill text-sm font-bold transition-all shadow-soft border ${activeTab === 'groom' ? 'bg-primary text-white border-primary' : 'bg-white text-standby border-slate-200 hover:border-primary/50'}`}
                    >
                        Nhà Trai
                    </button>
                    <button
                        onClick={() => setActiveTab('bride')}
                        className={`px-6 py-2.5 rounded-pill text-sm font-bold transition-all shadow-soft border ${activeTab === 'bride' ? 'bg-primary text-white border-primary' : 'bg-white text-standby border-slate-200 hover:border-primary/50'}`}
                    >
                        Nhà Gái
                    </button>
                </div>
            </div>

            <Card className="max-w-5xl mx-auto p-0 overflow-hidden border border-slate-100 shadow-soft">
                <div className="grid md:grid-cols-2">
                    <div className="p-8 md:p-12 flex flex-col justify-center">
                        <div className="flex items-start gap-4 mb-6">
                            <div className="bg-primary/10 p-4 rounded-xl text-primary">
                                <MapPin size={28} />
                            </div>
                            <div>
                                <h4 className="text-xs font-bold uppercase tracking-widest text-primary mb-2">{current.title}</h4>

                                <p className="text-slate-600 font-sans leading-relaxed text-sm">{current.address}</p>
                                <p className="text-xs text-primary/70 italic mt-1">({current.landmark})</p>
                            </div>
                        </div>

                        {/* Events Schedule */}
                        <div className="space-y-3 mb-8">
                            {current.events.map((event, idx) => (
                                <div key={idx} className="bg-slate-50 rounded-lg p-3 border border-slate-100">
                                    <p className="text-xs font-bold text-primary uppercase tracking-wide mb-1">{event.name}</p>
                                    <div className="flex items-start gap-2 text-sm text-slate-700">
                                        <Calendar size={14} className="text-slate-400 mt-1" />
                                        <div className="flex flex-col">
                                            <span className="font-medium">{event.date}</span>
                                            <span className="text-slate-400 text-[11px] italic mt-0.5">{event.lunarDate}</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-slate-600 mt-0.5">
                                        <Clock size={14} className="text-slate-400" />
                                        <span>{event.time}</span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <button
                            onClick={() => window.open(current.googleMapsUrl, '_blank')}
                            className="bg-primary text-white font-bold py-4 px-8 rounded-lg shadow-soft hover:bg-primary/90 transition-all flex items-center justify-center gap-3 w-full md:w-fit"
                        >
                            <Navigation size={20} />
                            <span>Mở Google Maps</span>
                        </button>
                    </div>

                    <div className="h-[400px] md:h-auto w-full bg-slate-100 grayscale-[0.3]">
                        <iframe
                            width="100%"
                            height="100%"
                            frameBorder="0"
                            scrolling="no"
                            marginHeight={0}
                            marginWidth={0}
                            src={`https://maps.google.com/maps?q=${current.mapQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                            title="Map Preview"
                            className="w-full h-full"
                        ></iframe>
                    </div>
                </div>
            </Card>
        </Section>
    );
};
