import { ILocation } from "src/types/global";

// Get location components from Google Autocomplete API
const getLocationFields = (place, location:ILocation) => {
    for (const component of place.address_components) {
        const componentType = component.types[0];
        switch (componentType) {
            case "street_number": {
                location.street = `${component.long_name} ${location.street}`;
                break;
            }
            case "postal_code": {
                location.zipcode = `${component.long_name}${location.zipcode}`;
                break;
            }

            case "locality":
                location.city = component.long_name;
                break;

            case "administrative_area_level_1": {
                location.state = component.short_name;
                break;
            }

            case "country":
                location.country = component.long_name;
                break;
        }
    }
    location.formattedAddress = place?.formatted_address
    location.coordinates = [place?.geometry?.location?.lat(), place?.geometry?.location?.lng()]
}

export default getLocationFields;