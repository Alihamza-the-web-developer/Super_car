import { useState } from "react";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

export default function Account() {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    firstName: "Michael",
    lastName: "Thompson",
    email: "michael.thompson@eliteluxury.com",
    phone: "+1 (555) 123-4567",
    address: "123 Luxury Ave, Washington DC 20001",
    memberSince: "January 2010"
  });

  const handleSave = () => {
    setIsEditing(false);
    // Save the updated profile data to the server or local storage
    console.log("Profile data saved:", profileData);
  };
  
  const handleCancel = () => {
    setIsEditing(false);
    // Reset the form data to its original state
    setProfileData({
      firstName: "Michael",
      lastName: "Thompson",
      email: "michael.thompson@eliteluxury.com",
      phone: "+1 (555) 123-4567",
      address: "123 Luxury Ave, Washington DC 20001",
      memberSince: "January 2010",
    });
  };

  return (
    <div className="min-h-screen bg-light-gray">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-20 pb-8 bg-primary-black text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center">
            <div className="mb-6">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=387&q=80"
                alt="Profile"
                className="w-32 h-32 rounded-full object-cover border-4 border-luxury-gold mx-auto shadow-luxury-medium"
                data-testid="profile-image"
              />
            </div>
            <h1 className="font-serif text-3xl md:text-4xl font-bold mb-2">
              {profileData.firstName} {profileData.lastName}
            </h1>
            <p className="text-gray-300">
              Founder & CEO • Member since {profileData.memberSince}
            </p>
          </div>
        </div>
      </section>

      {/* Account Content */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Profile Information */}
            <div className="lg:col-span-2">
              <Card className="shadow-luxury">
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <CardTitle className="font-serif text-2xl text-charcoal">
                      Profile Information
                    </CardTitle>
                    {!isEditing ? (
                      <Button
                        onClick={() => setIsEditing(true)}
                        variant="outline"
                        className="border-luxury-gold text-luxury-gold hover:bg-luxury-gold hover:text-primary-black"
                        data-testid="button-edit-profile"
                      >
                        <i className="fas fa-edit mr-2"></i>
                        Edit Profile
                      </Button>
                    ) : (
                      <div className="space-x-2">
                        <Button
                          onClick={handleSave}
                          className="bg-luxury-gold hover:bg-yellow-400 text-primary-black"
                          data-testid="button-save-profile"
                        >
                          Save
                        </Button>
                        <Button
                          onClick={handleCancel}
                          variant="outline"
                          data-testid="button-cancel-edit"
                        >
                          Cancel
                        </Button>
                      </div>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="firstName" className="text-charcoal font-medium">
                        First Name
                      </Label>
                      <Input
                        id="firstName"
                        value={profileData.firstName}
                        disabled={!isEditing}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setProfileData({...profileData, firstName: e.target.value})}
                        className={!isEditing ? "bg-gray-50" : ""}
                        data-testid="input-first-name"
                      />
                    </div>
                    <div>
                      <Label htmlFor="lastName" className="text-charcoal font-medium">
                        Last Name
                      </Label>
                      <Input
                        id="lastName"
                        value={profileData.lastName}
                        disabled={!isEditing}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setProfileData({...profileData, lastName: e.target.value})}
                        className={!isEditing ? "bg-gray-50" : ""}
                        data-testid="input-last-name"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="email" className="text-charcoal font-medium">
                      Email Address
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={profileData.email}
                      disabled={!isEditing}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setProfileData({...profileData, email: e.target.value})}
                      className={!isEditing ? "bg-gray-50" : ""}
                      data-testid="input-email"
                    />
                  </div>

                  <div>
                    <Label htmlFor="phone" className="text-charcoal font-medium">
                      Phone Number
                    </Label>
                    <Input
                      id="phone"
                      value={profileData.phone}
                      disabled={!isEditing}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setProfileData({...profileData, phone: e.target.value})}
                      className={!isEditing ? "bg-gray-50" : ""}
                      data-testid="input-phone"
                    />
                  </div>

                  <div>
                    <Label htmlFor="address" className="text-charcoal font-medium">
                      Address
                    </Label>
                    <Input
                      id="address"
                      value={profileData.address}
                      disabled={!isEditing}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setProfileData({...profileData, address: e.target.value})}
                      className={!isEditing ? "bg-gray-50" : ""}
                      data-testid="input-address"
                    />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Account Summary */}
            <div className="space-y-6">
              <Card className="shadow-luxury">
                <CardHeader>
                  <CardTitle className="font-serif text-xl text-charcoal">
                    Account Summary
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-medium-gray">Member Status</span>
                    <span className="font-semibold luxury-gold">Platinum</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-medium-gray">Total Rentals</span>
                    <span className="font-semibold text-charcoal">47</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-medium-gray">Favorite Vehicle</span>
                    <span className="font-semibold text-charcoal">Rolls-Royce</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between items-center">
                    <span className="text-medium-gray">Total Spent</span>
                    <span className="font-bold text-lg luxury-gold">$125,750</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-luxury">
                <CardHeader>
                  <CardTitle className="font-serif text-xl text-charcoal">
                    Quick Actions
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button 
                    className="w-full bg-luxury-gold hover:bg-yellow-400 text-primary-black font-semibold"
                    data-testid="button-new-booking"
                  >
                    <i className="fas fa-calendar-plus mr-2"></i>
                    New Booking
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full border-charcoal text-charcoal hover:bg-charcoal hover:text-white"
                    data-testid="button-view-history"
                  >
                    <i className="fas fa-history mr-2"></i>
                    View History
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full border-charcoal text-charcoal hover:bg-charcoal hover:text-white"
                    data-testid="button-support"
                  >
                    <i className="fas fa-headset mr-2"></i>
                    Contact Support
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
