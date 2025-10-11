"use client";
import React, { useState, useEffect } from 'react';
import { MapPin, X, Loader2 } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { toast } from '../hooks/use-toast';
import cities from '../components/cities.json';



const LocationSelector = ({ onLocationChange }) => {
  const [location, setLocation] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isDetecting, setIsDetecting] = useState(false);
  const [manualAddress, setManualAddress] = useState('');

  useEffect(() => {
    // Check if location is saved in localStorage
    const savedLocation = localStorage.getItem('userLocation');
    if (savedLocation) {
      const loc = JSON.parse(savedLocation);
      setLocation(loc);
      if (onLocationChange) onLocationChange(loc);
    }
  }, [onLocationChange]);

  const handleAutoDetect = () => {
    if (!navigator.geolocation) {
      toast({
        title: "Location not supported",
        description: "Your browser doesn't support geolocation",
        variant: "destructive"
      });
      return;
    }

    setIsDetecting(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        
        // In real app, use reverse geocoding API to get address
        // For now, using mock data
        const mockLocation = {
          address: "Koramangala, Bangalore",
          pincode: "560034",
          city: "Bangalore",
          lat: latitude,
          lng: longitude
        };

        setLocation(mockLocation);
        localStorage.setItem('userLocation', JSON.stringify(mockLocation));
        if (onLocationChange) onLocationChange(mockLocation);
        setIsDetecting(false);
        setIsOpen(false);
        
        toast({
          title: "Location detected!",
          description: mockLocation.address
        });
      },
      (error) => {
        setIsDetecting(false);
        toast({
          title: "Location access denied",
          description: "Please enter your address manually",
          variant: "destructive"
        });
      }
    );
  };

  const handleManualSubmit = (e) => {
    e.preventDefault();
    if (!manualAddress.trim()) {
      toast({
        title: "Address required",
        description: "Please enter your delivery address",
        variant: "destructive"
      });
      return;
    }

    const newLocation = {
      address: manualAddress,
      pincode: "N/A",
      city: "N/A",
      lat: null,
      lng: null
    };

    setLocation(newLocation);
    localStorage.setItem('userLocation', JSON.stringify(newLocation));
    if (onLocationChange) onLocationChange(newLocation);
    setIsOpen(false);
    setManualAddress('');
    
    toast({
      title: "Location saved!",
      description: newLocation.address
    });
  };

  const handleClearLocation = () => {
    setLocation(null);
    localStorage.removeItem('userLocation');
    if (onLocationChange) onLocationChange(null);
    toast({
      title: "Location cleared",
      description: "Please set your delivery location"
    });
  };


  
  const [query, setQuery] = useState('');
	const [suggestions, setSuggestions] = useState([]);
	const [currentLoc, setCurrentLoc] = useState(null);
  
	 const handleLocationSearch = (query) => {
		if (query.length > 0) {
		const filteredSuggestions = cities.filter((item) => {
			return item.name.toLowerCase().includes(query.toLowerCase());
		});
		setSuggestions(filteredSuggestions);
		// const query = axios.get(`https://api.postalpincode.in/pincode/${query}`)


		} else {
		setSuggestions([]);
		}
	};

 const handleSuggestionClick = (suggestion) => {
    setQuery(suggestion.name +', '+ suggestion.state);
    setSuggestions([]);
	localStorage.setItem('selectedCity', JSON.stringify(suggestion));
	setCurrentLoc(suggestion);
  };

  useEffect(() => {
	
	const storedCity = localStorage.getItem('selectedCity');
	console.log("Stored City:", storedCity);
	const inputElement = document.getElementById('locationInput') | null;
	if (storedCity) {
		setCurrentLoc(JSON.parse(storedCity));
		setQuery((JSON.parse(storedCity)).name +', '+ (JSON.parse(storedCity)).state);
		// inputElement?.value = (JSON.parse(storedCity)).name +', '+ (JSON.parse(storedCity)).state;
	}
  
	
  }, [])



  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors text-left"
      >
        <MapPin className={`w-5 h-5 ${location ? 'text-[#FBC02D]' : 'text-gray-500'}`} />
        <div className="flex-1 min-w-0">
          {location ? (
            <div>
              <p className="text-sm font-semibold text-gray-900 truncate">{location.address}</p>
              <p className="text-xs text-gray-500">Click to change</p>
            </div>
          ) : (
            <div>
              <p className="text-sm font-semibold text-gray-900">Set Location</p>
              <p className="text-xs text-gray-500">For accurate delivery time</p>
            </div>
          )}
        </div>
      </button>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl">Select Your Location</DialogTitle>
            <DialogDescription>
              We'll show you the best prices with accurate delivery times
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 mt-4">
            {/* Auto-detect location */}
            <Button
              onClick={handleAutoDetect}
              disabled={isDetecting}
              className="w-full h-14 bg-[#FBC02D] hover:bg-[#F9A825] text-white font-semibold rounded-xl"
            >
              {isDetecting ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Detecting location...
                </>
              ) : (
                <>
                  <MapPin className="w-5 h-5 mr-2" />
                  Auto-detect my city
                </>
              )}
            </Button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-2 text-gray-500">Or</span>
              </div>
            </div>

            {/* Manual address input */}

            <form onSubmit={handleManualSubmit} className="space-y-3">
              <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">
                Enter your address manually
              </label>
              <input
             
								// value={currentLoc ? (currentLoc.name +', '+ currentLoc.state) : query}
								value={query}
								onChange={(e) => {
								setQuery(e.target.value);
								handleLocationSearch(e.target.value);
								}}
								type="text"
								placeholder="Enter your City"
								className="form-control loc rounded-xl p-4 w-100 flex-grow-1 border-1 formglass"
								id="locationInput"
								
							/>
              {suggestions.length > 0 && (
								<ul
								style={{
									position: 'absolute',
									// top: '100%',
									left: 0,
									width: '100%',
									backgroundColor: 'white',
									border: '1px solid #ccc',
									maxHeight: '200px',
									overflowY: 'scroll',
									padding: '0',
									zIndex: 1,
									listStyle: 'none',
									margin: 0,
								}}
								>
								{suggestions.map((suggestion) => (
									<li
										className="citylist"
									key={suggestion.id}
									onClick={() => handleSuggestionClick(suggestion)}
									style={{ padding: '10px', paddingBottom:'0px', borderBottom:'1px solid rgb(100,100,100)', cursor: 'pointer' }}
									>
										<p className="text-black mb-1">{suggestion.name}</p>
										<p className="mb-1">{suggestion.state}</p>
									
									</li>
								))}
								</ul>
							)}
                {/* 
                  type="text"
                  placeholder="e.g., Koramangala, Bangalore - 560034"
                  value={manualAddress}
                  onChange={(e) => setManualAddress(e.target.value)}
                  className="h-12 rounded-xl"
                /> */}
              </div>
              <Button
                type="submit"
                className="w-full h-12 bg-amber-500 hover:bg-amber-800 text-white font-semibold rounded-xl"
              >
                Save Address
              </Button>
            </form>

            {location && (
              <Button
                onClick={handleClearLocation}
                variant="ghost"
                className="w-full text-red-500 hover:text-red-600 hover:bg-red-50"
              >
                <X className="w-4 h-4 mr-2" />
                Clear Location
              </Button>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default LocationSelector;