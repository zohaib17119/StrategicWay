import { useEffect, useRef, useState } from "react";
import usePlacesService from "react-google-autocomplete/lib/usePlacesAutocompleteService";
import globalStyles from "src/global.module.scss";
import Styles from "src/components/common/Form/InputField/styles.module.scss";
import { ILocation } from "src/types/global";
import getLocationFields from "src/helper/getLocationFields";
interface ILocationField {
  locationObj: ILocation;
  setLocationObj: (param: ILocation) => void;
  showLabel?: boolean;
  haveMarginVertical?: boolean;
  placeholder?: string;
  label?: string;
  customClass?: string;
  variant?: 'normal' | 'round' | 'borderBottom';
}

const LocationField = ({
  locationObj,
  setLocationObj,
  showLabel = true,
  haveMarginVertical = true,
  variant = 'normal',
  customClass,
  label = 'Location',
  ...props
}: ILocationField) => {
  const { placesService, placePredictions, getPlacePredictions } = usePlacesService({
    apiKey: import.meta.env.VITE_APP_GOOGLE_AUTOCOMPLETE_API,
  });
  const [place, setPlace] = useState(null);
  const [selectedplace, setSelectedPlace] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);
  const divRef = useRef(null);
  const [inputValue, setInputValue] = useState('');
  const [InputErr, setInputErr] = useState('');

  const location: ILocation = {
    type: "Point",
    coordinates: [0, 0],
    formattedAddress: "",
    street: "",
    zipcode: "",
    city: "",
    state: "",
    country: "",
  };

  const regex = /^(?! )(?!.* $)(?!.*  )[a-zA-Z\s]*$/;

  const handleInputChange = (e: any) => {
    setInputValue(e.target.value);
    if (regex.test(e.target.value) || selectedplace?.description.length) {
      setInputErr("");
    } else {
      setInputErr("Invalid input");
    }
    getPlacePredictions({ input: e.target.value });
  };

  const onPlaceSelect = (item) => {
    setSelectedPlace(item);
    setShowDropdown(false);
  };

  useEffect(() => {
    if (!locationObj?.formattedAddress) return
    setInputValue(locationObj?.formattedAddress)
  }, [locationObj])

  useEffect(() => {
    if (placePredictions.length && selectedplace)
      placesService?.getDetails(
        {
          placeId: selectedplace.place_id,
        },
        (place) => setPlace(place)
      );
  }, [selectedplace, placePredictions]);

  useEffect(() => {
    if (!place?.address_components) return;
    getLocationFields(place, location);
  }, [place]);

  useEffect(() => {
    if (!location.country.length) return;
    setLocationObj({ ...location });
  }, [location]);

  useEffect(() => {
    if (!selectedplace?.description) return;
    setInputValue(selectedplace?.description);
  }, [selectedplace]);

  useEffect(() => {
    const handleDocumentClick = (event) => {
      if (divRef.current && !divRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('click', handleDocumentClick);

    return () => {
      document.removeEventListener('click', handleDocumentClick);
    };
  }, []);

  return (
    <>
      <div
        ref={divRef}
        className={`${Styles.inputField_main} ${Styles.locationFieldMain} ${Styles[variant]} ${haveMarginVertical && "my-2"} ${Styles[customClass]}`}
      >
        {showLabel && <label className="pb-2"> {label} </label>}
        <input
          placeholder={props.placeholder || "Location"}
          onChange={(e) => handleInputChange(e)}
          onFocus={() => setShowDropdown(true)}
          value={inputValue}
          className={`${Styles[customClass]}`}
          {...props}
        />
        {
          InputErr ?
            <p className="c-red f16">
              {InputErr || "Invalid input!"}
            </p>
            : ''
        }
        {
          showDropdown && placePredictions?.length && !InputErr ?
            <ul className={globalStyles.cardboxshadowqa}>
              {placePredictions?.map((item, index) => {
                return (
                  <li key={index} onClick={() => onPlaceSelect(item)}>
                    {item?.description}
                  </li>
                );
              })}
            </ul>
            :
            ""
        }
      </div>
    </>
  );
};

export default LocationField;
