import { useState, useMemo } from "react";
import Search from "src/components/common/Search";
import Styles from "./styles.module.scss";
import { debounce } from "src/utils/debounce";
import ApolloService from "src/Services/apollo.service";
import { useRobiAi } from "src/hooks/useRobiAi";

const placeholderImage = "https://static.licdn.com/aero-v1/sc/h/9c8pery4andzj6ohjkjp54ma2";
const EmailIcon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/Email Icon.png";
const PhoneIcon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/Phone Icon.png";
const LinkedinIcon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/LinkedIn Icon.png";
const SequenceIcon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/Sequence Icon.png";

const Employees = () => {
    const { selectedOrganizationEmployees: CompanyEmployees, setSelectedOrganizationEmployees, selectedOrganization } = useRobiAi()
    const [employeeImages, setEmployeeImages] = useState({});
    const [SearchLoading, setSearchLoading] = useState(false)

    const checkImageValid = (url) => {
        return new Promise((resolve) => {
            const img = new Image();
            img.src = url;
            img.onload = () => resolve(true);
            img.onerror = () => resolve(false);
        });
    };

    useMemo(() => {
        CompanyEmployees?.forEach(employee => {
            checkImageValid(employee.photo_url).then(isValid => {
                setEmployeeImages(prevState => ({
                    ...prevState,
                    [employee.photo_url]: isValid ? employee.photo_url : placeholderImage
                }));
            });
        });
    }, [CompanyEmployees]);

    const handleChange = (e: any) => {
        const value = e?.target?.value;
        handleSearch(value);
    }

    const handleSearch = debounce((value: string) => {
        try {
            debounce(async () => {
                setSearchLoading(true)
                const response = await ApolloService.searchPeople({ q_organization_domains: selectedOrganization?.primary_domain, q_keywords: value, per_page: 10, page: 1 });
                setSelectedOrganizationEmployees(response?.data?.people)
                setSearchLoading(false)
            }, 500)();
        } catch (error) {
            setSearchLoading(false)
            console.log(error);
        }
    }, 500);

    return (
        <div className={Styles.EmployeesMainWrapper}>
            <div className="my-4 d-flex">
                <div className="w-50"></div>
                <div className="w-50">
                    <Search placeholder="Search tasks, assignee, keywords" size="x-small" icon={true} variant="search1" onChange={handleChange} />
                </div>
            </div>
            <div className={Styles.EmployeesTableMainWrapper}>
                <table>
                    <tbody>
                        {SearchLoading ? <div className="d-flex justify-content-center align-items-center" style={{ height: "calc(100vh - 500px)" }}>Loading...</div> : CompanyEmployees && CompanyEmployees?.length ? CompanyEmployees.map((employee) => (
                            <tr key={employee.id}>
                                <td>
                                    <input
                                        type="checkbox"
                                        name="select_all"
                                        id="select_all"
                                        className="cursor-pointer"
                                    />
                                </td>
                                <td>
                                    <div className={Styles.UserInfoMain}>
                                        <div className={Styles.UserImageMain}>
                                            <img fetchPriority="high" decoding="async"src={employeeImages[employee.photo_url] || placeholderImage} alt={employee.name} />
                                        </div>
                                        <div className={Styles.UserName}>{employee?.name}</div>
                                    </div>
                                </td>
                                <td><div className={Styles.CompanyName}>{employee?.organization?.name}</div></td>
                                <td>
                                    <div className={Styles.Designation}>{employee?.title}</div>
                                </td>
                                <td>
                                    <div className={Styles.ContactsIconsMain}>
                                        <div className={Styles.EmailIconMain} onClick={() => window.open(`mailto:${employee?.email}`, "_blank")}>
                                            <img fetchPriority="high" decoding="async"src={EmailIcon} alt="Email Icon" />
                                        </div>
                                        <div className={Styles.PhoneIconMain} onClick={() => window.open(`tel:${employee?.phone_numbers[0]?.sanitized_number}`, "_blank")}>
                                            <img fetchPriority="high" decoding="async"src={PhoneIcon} alt="Phone Icon" />
                                        </div>
                                        <div className={Styles.LinkedinIconMain} onClick={() => window.open(employee?.linkedin_url)}>
                                            <img fetchPriority="high" decoding="async"src={LinkedinIcon} alt="Linkedin Icon" />
                                        </div>
                                        <div className={Styles.LinkedinIconMain} onClick={() => window.open(employee?.linkedin_url)}>
                                            <img fetchPriority="high" decoding="async"src={SequenceIcon} alt="Sequence Icon" />
                                        </div>
                                    </div>
                                </td>
                            </tr>
                        )) : <div className="d-flex justify-content-center align-items-center" style={{ height: "calc(100vh - 500px)" }}>No Employee Found...</div>}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default Employees;
