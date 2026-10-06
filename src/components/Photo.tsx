import { useState } from "react";
import fallbackOffice from "../../public/images/owner-laptop.jpg";
import fallbackShop from "../../public/images/owner-cafe.jpg";

const PHOTOS = {
  workspace: { src: "https://images.pexels.com/photos/8636589/pexels-photo-8636589.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", fallback: fallbackOffice, alt: "A bright workspace with a laptop and business reports on a monitor" },
  owner: { src: "https://images.pexels.com/photos/6684764/pexels-photo-6684764.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", fallback: fallbackShop, alt: "A small-business owner working on a laptop at a cafe counter" },
  desk: { src: "https://images.pexels.com/photos/6483626/pexels-photo-6483626.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", fallback: fallbackOffice, alt: "A calm, minimal desk with a laptop, vase and business essentials" },
};

export default function Photo({ name, eager = false, className = "" }: { name: keyof typeof PHOTOS; eager?: boolean; className?: string }) {
  const [failed, setFailed] = useState(false);
  const photo = PHOTOS[name];
  return <img className={className} src={failed ? photo.fallback : photo.src} alt={photo.alt} width={1200} height={627} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : "auto"} decoding="async" onError={() => setFailed(true)} />;
}