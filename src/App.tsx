import { Switch, Route } from "wouter";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import MessagingFloatingButton from "@/components/whatsapp-floating-button";
import CookieConsent from "@/components/cookie-consent";
import { useVisitorTracking } from "@/hooks/useVisitorTracking";
import { ThemeProvider } from "@/contexts/ThemeContext";
import Home from "@/pages/home";
import About from "@/pages/about";
import Blog from "@/pages/blog";
import BlogDetail from "@/pages/blog-detail";
import Fleet from "@/pages/fleet";
import Testimonials from "@/pages/testimonials";
import Account from "@/pages/account";
import Services from "@/pages/services";
import History from "@/pages/history";
import AirportTransferBooking from "@/pages/airport-transfer-booking";
import BookingForm from "@/pages/booking-form";
import Checkout from "@/pages/checkout";
import CityTourBooking from "@/pages/city-tour-booking";
import CityTourBookingForm from "@/pages/city-tour-booking-form";
import CityTourCheckout from "@/pages/city-tour-checkout";
import EventHireBooking from "@/pages/event-hire-booking";
import EventHireBookingForm from "@/pages/event-hire-booking-form";
import EventHireCheckout from "@/pages/event-hire-checkout";
import VehicleDetails from "@/pages/vehicle-details";
import Contact from "@/pages/contact";
import PrivacyPolicy from "@/pages/privacy-policy";
import TermsOfService from "@/pages/terms-of-service";
import AdminMessages from "@/pages/admin-messages";
import ReplyToMessage from "@/pages/reply-to-message";
import ServerPage from "@/pages/server";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/blog" component={Blog} />
      <Route path="/blog/:slug" component={BlogDetail} />
      <Route path="/fleet" component={Fleet} />
      <Route path="/services" component={Services} />
      <Route path="/history" component={History} />
      <Route path="/server" component={ServerPage} />
      <Route path="/testimonials" component={Testimonials} />
      <Route path="/account" component={Account} />
      <Route path="/airport-transfer-booking" component={AirportTransferBooking} />
      <Route path="/booking-form" component={BookingForm} />
      <Route path="/checkout" component={Checkout} />
      <Route path="/city-tour-booking" component={CityTourBooking} />
      <Route path="/city-tour-booking-form" component={CityTourBookingForm} />
      <Route path="/city-tour-checkout" component={CityTourCheckout} />
      <Route path="/event-hire-booking" component={EventHireBooking} />
      <Route path="/event-hire-booking-form" component={EventHireBookingForm} />
      <Route path="/event-hire-checkout" component={EventHireCheckout} />
      <Route path="/vehicle-details/:id" component={VehicleDetails} />
      <Route path="/contact" component={Contact} />
      <Route path="/privacy-policy" component={PrivacyPolicy} />
      <Route path="/terms-of-service" component={TermsOfService} />
      <Route path="/admin/messages" component={AdminMessages} />
      <Route path="/reply" component={ReplyToMessage} />
    </Switch>
  );
}

function App() {
  // Enable visitor tracking for the entire app
  useVisitorTracking();

  return (
    <ThemeProvider>
      <TooltipProvider>
        <Toaster />
        <Router />
        <MessagingFloatingButton />
        <CookieConsent />
      </TooltipProvider>
    </ThemeProvider>
  );
}

export default App;
