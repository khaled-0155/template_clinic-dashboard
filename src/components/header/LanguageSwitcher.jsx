import { Button, Dropdown } from "antd";
import { useTranslation } from "react-i18next";

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  const languages = [
    {
      key: "en",
      label: (
        <div className="lang-item">
          <img src="/images/flags/en.png" alt="English" />
        </div>
      ),
    },
    {
      key: "ar",
      label: (
        <div className="lang-item">
          <img src="/images/flags/ar.png" alt="Arabic" />
        </div>
      ),
    },
  ];

  const changeLanguage = ({ key }) => {
    i18n.changeLanguage(key);
    document.documentElement.dir = key === "ar" ? "rtl" : "ltr";
  };

  return (
    <Dropdown
      menu={{
        items: languages,
        onClick: changeLanguage,
      }}
      trigger={["click"]}
      placement="bottomRight"
    >
      <Button className="lang-btn">
        <img
          src={
            i18n.language === "en"
              ? "/images/flags/en.png"
              : "/images/flags/ar.png"
          }
          alt="lang"
        />
      </Button>
    </Dropdown>
  );
};

export default LanguageSwitcher;
