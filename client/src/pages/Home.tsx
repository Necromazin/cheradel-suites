import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";
import { MapPin, Wifi, Wind, Car, Lock, Phone, Mail, Clock, Star } from "lucide-react";
import { MapView } from "@/components/Map";

export default function Home() {
  const [bookingForm, setBookingForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    checkInDate: "",
    checkOutDate: "",
    roomPreference: "standard",
    specialRequests: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submitBooking = trpc.bookings.submit.useMutation();

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const checkInDate = new Date(bookingForm.checkInDate);
      const checkOutDate = new Date(bookingForm.checkOutDate);

      if (checkOutDate <= checkInDate) {
        toast.error("Check-out date must be after check-in date");
        setIsSubmitting(false);
        return;
      }

      await submitBooking.mutateAsync({
        fullName: bookingForm.fullName,
        email: bookingForm.email,
        phone: bookingForm.phone,
        checkInDate,
        checkOutDate,
        roomPreference: bookingForm.roomPreference,
        specialRequests: bookingForm.specialRequests,
      });

      toast.success("Booking inquiry submitted successfully! We'll contact you soon.");
      setBookingForm({
        fullName: "",
        email: "",
        phone: "",
        checkInDate: "",
        checkOutDate: "",
        roomPreference: "standard",
        specialRequests: "",
      });
    } catch (error) {
      toast.error("Failed to submit booking. Please try again.");
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const amenities = [
    { icon: Wifi, label: "High-Speed WiFi", description: "Complimentary internet throughout the property" },
    { icon: Wind, label: "Air Conditioning", description: "Climate control in every room" },
    { icon: Car, label: "Free Parking", description: "Secure parking available on-site" },
    { icon: Lock, label: "24/7 Security", description: "Professional security and surveillance" },
  ];


  const attractions = [
    { name: "Iligan City Hall", distance: "2.5 km", description: "Historic government center" },
    { name: "Lanao Lake", distance: "8 km", description: "Scenic natural landmark" },
    { name: "Panguil Bay", distance: "5 km", description: "Beautiful coastal area" },
    { name: "Maria Cristina Falls", distance: "12 km", description: "Spectacular waterfall" },
  ];

  const reviews = [
    {
      name: "Maria Santos",
      rating: 5,
      text: "Absolutely wonderful stay! The rooms are immaculate and the staff is incredibly friendly. Best value in Iligan City.",
    },
    {
      name: "John Reyes",
      rating: 5,
      text: "Great location, comfortable beds, and excellent service. Will definitely come back for my next business trip.",
    },
    {
      name: "Patricia Gonzales",
      rating: 5,
      text: "Perfect for families! Spacious rooms, clean facilities, and the staff went above and beyond to help us.",
    },
  ];

  const rooms = [
    {
      name: "Standard Room",
      description: "Cozy and comfortable, perfect for solo travelers or couples",
      capacity: "1-2 guests",
      price: "₱1,500/night",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510417329/UNyhyyyp8tm6YxFWGZLZBN/standard-room-VbLpgkVzD4kAyT5JmkMe8x.webp",
      amenities: ["Queen bed", "Private bathroom", "Air conditioning", "WiFi"],
    },
    {
      name: "Family Room",
      description: "Spacious suite ideal for families and groups",
      capacity: "3-4 guests",
      price: "₱2,500/night",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510417329/UNyhyyyp8tm6YxFWGZLZBN/family-room-cbpv4HvYrj3e6BhiNaGs9e.webp",
      amenities: ["Multiple beds", "Living area", "Private bathroom", "Air conditioning", "WiFi"],
    },
    {
      name: "Deluxe Suite",
      description: "Premium accommodation with premium amenities",
      capacity: "2-3 guests",
      price: "₱2,000/night",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663510417329/UNyhyyyp8tm6YxFWGZLZBN/hero-suite-VVRnLtwJMY4qSpKfqVkb4g.webp",
      amenities: ["King bed", "Work desk", "Luxury bathroom", "Air conditioning", "WiFi"],
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background border-b border-border">
        <div className="container flex items-center justify-between h-16">
          <h1 className="text-2xl font-bold tracking-tight">Cheradel Suites</h1>
          <div className="hidden md:flex gap-8">
            <a href="#features" className="text-sm hover:text-accent transition">Features</a>
            <a href="#rooms" className="text-sm hover:text-accent transition">Rooms</a>
            <a href="#reviews" className="text-sm hover:text-accent transition">Reviews</a>
            <a href="#location" className="text-sm hover:text-accent transition">Location</a>
            <a href="#booking" className="text-sm hover:text-accent transition">Book</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="section-spacing relative overflow-hidden">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div>
                <div className="w-12 h-0.5 bg-accent mb-6"></div>
                <h1 className="mb-4">
                  Stay Comfortable Without Overspending
                </h1>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Modern, clean, and affordable suites in Iligan City—perfect for short stays, business trips, or family visits. Experience luxury hospitality at accessible prices.
                </p>
              </div>
              <a href="#booking" className="inline-block">
                <Button className="bg-accent text-accent-foreground hover:opacity-90 px-8 py-6 text-base font-semibold uppercase tracking-wide">
                  Book Your Stay Now
                </Button>
              </a>
            </div>
            <div className="image-container h-96 lg:h-full">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663510417329/UNyhyyyp8tm6YxFWGZLZBN/hero-suite-noDC8yQ5FDmE3HLexK9a3W.png"
                alt="Luxury suite at Cheradel Suites"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="section-spacing bg-card">
        <div className="container">
          <div className="section-header">
            <div className="w-12 h-0.5 bg-accent mb-6"></div>
            <h2>Why Choose Cheradel Suites?</h2>
            <p>Premium amenities and exceptional service at affordable rates</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {amenities.map((amenity, idx) => {
              const Icon = amenity.icon;
              return (
                <div key={idx} className="card-editorial">
                  <Icon className="w-8 h-8 text-accent mb-4" />
                  <h4 className="mb-2">{amenity.label}</h4>
                  <p className="text-sm text-muted-foreground">{amenity.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="section-spacing">
        <div className="container">
          <div className="section-header">
            <div className="w-12 h-0.5 bg-accent mb-6"></div>
            <h2>Guest Reviews</h2>
            <p>What our guests say about their stay at Cheradel Suites</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.map((review, idx) => (
              <Card key={idx} className="p-8 border border-border">
                <div className="flex gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                </div>
                <p className="testimonial mb-6 text-sm leading-relaxed">"{review.text}"</p>
                <p className="font-semibold">{review.name}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Rooms Section */}
      <section id="rooms" className="section-spacing bg-card">
        <div className="container">
          <div className="section-header">
            <div className="w-12 h-0.5 bg-accent mb-6"></div>
            <h2>Room Options</h2>
            <p>Choose the perfect accommodation for your needs</p>
          </div>
          <div className="rooms-grid">
            {rooms.map((room, idx) => (
              <div key={idx} className="card-editorial overflow-hidden">
                <div className="image-container h-48 mb-6">
                  <img src={room.image} alt={room.name} className="w-full h-full object-cover" />
                </div>
                <h3 className="mb-2">{room.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{room.description}</p>
                <div className="space-y-2 mb-6 text-sm">
                  <p><span className="font-semibold">Capacity:</span> {room.capacity}</p>
                  <p><span className="font-semibold">Price:</span> {room.price}</p>
                  <div>
                    <p className="font-semibold mb-2">Amenities:</p>
                    <ul className="space-y-1 text-xs text-muted-foreground">
                      {room.amenities.map((amenity, i) => (
                        <li key={i}>• {amenity}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section id="location" className="section-spacing">
        <div className="container">
          <div className="section-header">
            <div className="w-12 h-0.5 bg-accent mb-6"></div>
            <h2>Find Us Easily</h2>
            <p>Conveniently located in Iligan City with easy access to major attractions</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-6">
              <div className="card-editorial">
                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="mb-2">Address</h4>
                    <p className="text-sm text-muted-foreground">Iligan City, Mindanao, Philippines</p>
                  </div>
                </div>
              </div>
              <div className="card-editorial">
                <h4 className="mb-4">Nearby Attractions</h4>
                <div className="space-y-3">
                  {attractions.map((attraction, idx) => (
                    <div key={idx} className="pb-3 border-b border-border last:border-b-0 last:pb-0">
                      <p className="font-semibold text-sm">{attraction.name}</p>
                      <p className="text-xs text-muted-foreground">{attraction.distance} away</p>
                      <p className="text-xs text-muted-foreground">{attraction.description}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="card-editorial">
                <div className="flex items-start gap-4">
                  <Phone className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="mb-2">Phone</h4>
                    <p className="text-sm text-muted-foreground">(+63) 123-456-7890</p>
                  </div>
                </div>
              </div>
              <div className="card-editorial">
                <div className="flex items-start gap-4">
                  <Mail className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="mb-2">Email</h4>
                    <p className="text-sm text-muted-foreground">info@cheradel-suites.com</p>
                  </div>
                </div>
              </div>
              <div className="card-editorial">
                <div className="flex items-start gap-4">
                  <Clock className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="mb-2">Business Hours</h4>
                    <p className="text-sm text-muted-foreground">24/7 Reception</p>
                    <p className="text-sm text-muted-foreground">Check-in: 2:00 PM</p>
                    <p className="text-sm text-muted-foreground">Check-out: 11:00 AM</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="map-container rounded-lg overflow-hidden">
              <MapView initialCenter={{ lat: 8.7421, lng: 124.2383 }} initialZoom={15} />
            </div>
          </div>
        </div>
      </section>

      {/* Booking Form Section */}
      <section id="booking" className="section-spacing bg-card">
        <div className="container max-w-2xl">
          <div className="section-header">
            <div className="w-12 h-0.5 bg-accent mb-6"></div>
            <h2>Reserve Your Stay Today</h2>
            <p>Fill out the form below and we'll contact you to confirm your booking</p>
          </div>
          <form onSubmit={handleBookingSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="form-label">Full Name *</label>
                <Input
                  type="text"
                  className="form-input"
                  placeholder="Your full name"
                  value={bookingForm.fullName}
                  onChange={(e) => setBookingForm({ ...bookingForm, fullName: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="form-label">Email Address *</label>
                <Input
                  type="email"
                  className="form-input"
                  placeholder="your@email.com"
                  value={bookingForm.email}
                  onChange={(e) => setBookingForm({ ...bookingForm, email: e.target.value })}
                  required
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="form-label">Phone Number *</label>
                <Input
                  type="tel"
                  className="form-input"
                  placeholder="+63 123 456 7890"
                  value={bookingForm.phone}
                  onChange={(e) => setBookingForm({ ...bookingForm, phone: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="form-label">Room Preference *</label>
                <select
                  className="form-input"
                  value={bookingForm.roomPreference}
                  onChange={(e) => setBookingForm({ ...bookingForm, roomPreference: e.target.value })}
                >
                  <option value="standard">Standard Room</option>
                  <option value="family">Family Room</option>
                  <option value="deluxe">Deluxe Suite</option>
                </select>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="form-label">Check-in Date *</label>
                <Input
                  type="date"
                  className="form-input"
                  value={bookingForm.checkInDate}
                  onChange={(e) => setBookingForm({ ...bookingForm, checkInDate: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="form-label">Check-out Date *</label>
                <Input
                  type="date"
                  className="form-input"
                  value={bookingForm.checkOutDate}
                  onChange={(e) => setBookingForm({ ...bookingForm, checkOutDate: e.target.value })}
                  required
                />
              </div>
            </div>
            <div>
              <label className="form-label">Special Requests</label>
              <Textarea
                className="form-input"
                placeholder="Any special requests or requirements?"
                value={bookingForm.specialRequests}
                onChange={(e) => setBookingForm({ ...bookingForm, specialRequests: e.target.value })}
                rows={4}
              />
            </div>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-accent text-accent-foreground hover:opacity-90 py-6 text-base font-semibold uppercase tracking-wide"
            >
              {isSubmitting ? "Submitting..." : "Book Your Stay Now"}
            </Button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-12">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="text-background font-bold mb-4">Cheradel Suites</h4>
              <p className="text-sm text-background/80">Premium accommodation in Iligan City</p>
            </div>
            <div>
              <h4 className="text-background font-bold mb-4">Contact</h4>
              <p className="text-sm text-background/80">(+63) 123-456-7890</p>
              <p className="text-sm text-background/80">info@cheradel-suites.com</p>
            </div>
            <div>
              <h4 className="text-background font-bold mb-4">Hours</h4>
              <p className="text-sm text-background/80">24/7 Reception</p>
              <p className="text-sm text-background/80">Check-in: 2:00 PM</p>
            </div>
            <div>
              <h4 className="text-background font-bold mb-4">Follow Us</h4>
              <div className="flex gap-4">
                <a href="#" className="text-background/80 hover:text-background transition text-sm">Facebook</a>
                <a href="#" className="text-background/80 hover:text-background transition text-sm">Instagram</a>
              </div>
            </div>
          </div>
          <div className="border-t border-background/20 pt-8">
            <p className="text-center text-sm text-background/60">
              © 2024 Cheradel Suites. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
