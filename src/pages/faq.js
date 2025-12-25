import Accordion from "../components/Accordion/Accordion";
import AccordionItem from "../components/AccordionItem/AccordionItem";
import GiftSection from "../components/common/GiftSection";

const FaqPage = () => {
  return (
    <>
      <div className="faq-section mt-110 mb-110">
        <div className="container">
          <div className="faq-title">
            <h1>
              Frequently
              <svg
                color="#96B87D"
                xmlns="http://www.w3.org/2000/svg"
                width={53}
                height={50}
                viewBox="0 0 53 50"
              >
                <path d="M26.7227 10.7143L34.7395 0L35.1849 13.8393L48.1008 9.82143L40.084 20.792L53 25.4464L40.084 29.4643L48.1008 40.625L34.7395 36.1607V50L26.2773 38.8393L18.2605 50L17.8151 36.1607L4.89916 40.1786L12.916 29.4643L0 25L12.916 20.5357L4.89916 9.82143L18.2605 13.3929V0L26.7227 10.7143Z" />
              </svg>{" "}
              <br />
              <span>Asked Questions</span>
            </h1>
          </div>

          {/* Orders Section */}
          <div className="row g-4 mb-110">
            <div className="col-lg-4">
              <div className="faq-item">
                <h3>
                  Orders &nbsp;
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={27}
                    height={25}
                    viewBox="0 0 27 25"
                  >
                    <path d="M13.3613 5.35714L17.3697 0L17.5924 6.91964L24.0504 4.91071L20.042 10.396L26.5 12.7232L20.042 14.7321L24.0504 20.3125L17.3697 18.0804V25L13.1387 19.4196L9.13025 25L8.90756 18.0804L2.44958 20.0893L6.45798 14.7321L0 12.5L6.45798 10.2679L2.44958 4.91071L9.13025 6.69643V0L13.3613 5.35714Z" />
                  </svg>
                </h3>
              </div>
            </div>
            <div className="col-lg-8">
              <div className="faq-content">
                <div className="accordion" id="accordionExample">
                  <Accordion
                    items={[
                      {
                        title: "How can I place an order?",
                        content:
                          "Aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos only Integer purus onthis placerat felis non aliquam.Mauris nec justo vitae ante auctor tol  euismod sit amet non ipsul growing this Praesent commodo at  massa eget suscipit. Utani vitae enim velit.",
                      },
                      {
                        title:
                          "What information do I need to provide when placing an order?",
                        content: "....",
                      },
                    ]}
                  ></Accordion>
                </div>
              </div>
            </div>
          </div>

          {/* Products Section */}
          <div className="row g-4 mb-110">
            <div className="col-lg-4">
              <div className="faq-item">
                <h3>
                  Products &nbsp;
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={27}
                    height={25}
                    viewBox="0 0 27 25"
                  >
                    <path d="M13.3613 5.35714L17.3697 0L17.5924 6.91964L24.0504 4.91071L20.042 10.396L26.5 12.7232L20.042 14.7321L24.0504 20.3125L17.3697 18.0804V25L13.1387 19.4196L9.13025 25L8.90756 18.0804L2.44958 20.0893L6.45798 14.7321L0 12.5L6.45798 10.2679L2.44958 4.91071L9.13025 6.69643V0L13.3613 5.35714Z" />
                  </svg>
                </h3>
              </div>
            </div>
            <div className="col-lg-8">
              <div className="faq-content">
                <div className="accordion" id="accordionExample2">
                  <Accordion
                    items={[
                      {
                        title:
                          "What are the features and specifications of the product?",
                        content:
                          "Aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos only Integer purus onthis placerat felis non aliquam.Mauris nec justo vitae ante auctor tol  euismod sit amet non ipsul growing this Praesent commodo at  massa eget suscipit. Utani vitae enim velit.",
                      },
                      {
                        title:
                          "Can I pre-order a product that is out of stock?",
                        content: "....",
                      },
                    ]}
                  ></Accordion>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <GiftSection />
    </>
  );
};

export default FaqPage;
