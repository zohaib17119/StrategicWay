import { useEffect, useRef, useState } from "react";
import usePlacesService from "react-google-autocomplete/lib/usePlacesAutocompleteService";
import globalStyles from "src/global.module.scss";
import Styles from "src/components/common/Form/InputField/styles.module.scss";
import { ILocation } from "src/types/global";
import getLocationFields from "src/helper/getLocationFields";
import { useController, UseControllerProps } from "react-hook-form";

interface IControlledLocationField {
  locationObj: ILocation;
  setLocationObj: (param: ILocation) => void;
  showLabel?: boolean;
  haveMarginVertical?: boolean;
  placeholder?: string;
  label?: string;
  customClass?: string;
  variant?: 'normal' | 'round' | 'borderBottom';
  control: any | UseControllerProps["control"];
  name: string;
  value: string;
  setValue: any,
}

const ControlledLocationField = ({
  locationObj,
  setLocationObj,
  showLabel = true,
  haveMarginVertical = true,
  variant = 'normal',
  customClass = '',
  label = 'Location',
  control,
  name,
  value,
  setValue,
  ...props
}: IControlledLocationField) => {
  const { placesService, placePredictions, getPlacePredictions } = usePlacesService({
    apiKey: import.meta.env.VITE_APP_GOOGLE_AUTOCOMPLETE_API,
  });
  const [place, setPlace] = useState(null);
  const [selectedplace, setSelectedPlace] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);
  const divRef = useRef(null);
  const [LocError, setLocError] = useState('');

  const {
    field,
    fieldState: { error },
    formState: { isSubmitted },
  } = useController({
    name,
    control,
  });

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


  useEffect(() => {
    if(value?.length){
      getPlacePredictions({ input: value });
    }else{
      setLocationObj({
        type: "Point",
        coordinates: [0, 0],
        formattedAddress: "",
        street: "",
        zipcode: "",
        city: "",
        state: "",
        country: "",
      })
      setSelectedPlace(null)
    }
  }, [value]);

  const onPlaceSelect = (item) => {
    setSelectedPlace(item);
    setShowDropdown(false);
  };

  useEffect(() => {
    if (!locationObj?.formattedAddress) return;
    setValue('location', locationObj?.formattedAddress); 
  }, [locationObj]);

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
    setValue('location', selectedplace?.description); 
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


  useEffect(() => {
    if(value !== locationObj?.formattedAddress){
      setLocError("Select valid location")
    }
    if(!value?.length || value === locationObj?.formattedAddress){
      setLocError('')
    }
  }, [value, locationObj])


  return (
    <>
      <div
        ref={divRef}
        className={`${Styles.inputField_main} ${Styles.locationFieldMain} ${Styles[variant]} ${haveMarginVertical && "my-2"} ${Styles[customClass]}`}
      >
        {showLabel && <label className="pb-2"> {label} </label>}
        <input
          placeholder={props.placeholder || "Location"}
          onFocus={() => setShowDropdown(true)}
          value={value}
          {...field}
        />
        {
          error ? (
            <p className="c-secondary f16" id={`validation-schema-${name}`}>
              {error.message || "Invalid location!"}
            </p>
          ) : (
            ""
          )
        }
        {
          !error && LocError && !showDropdown ? (
            <p className="c-red f16" id={`validation-schema-${name}`}>
              { LocError || "Invalid location!"}
            </p>
          ) : (
            ""
          )
        }
        {
          showDropdown && placePredictions?.length && !error && value?.length ?
            <ul className={globalStyles.cardboxshadowqa}>
              {placePredictions?.map((item, index) => (
                <li key={index} onClick={() => onPlaceSelect(item)}>
                  {item?.description}
                </li>
              ))}
            </ul>
            : ""
        }
      </div>
    </>
  );
};

export default ControlledLocationField;
