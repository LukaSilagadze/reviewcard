export function HowToOrder({ t }) {
  return (
    <section id="how-to-order" className="section how-to-order" aria-labelledby="how-to-order-title">
      <div className="container">
        <div className="order-steps-heading">
          <h2 id="how-to-order-title">{t.howToOrder.title}</h2>
        </div>
        <ol className="order-steps" role="list">
          {t.howToOrder.steps.map((step, index) => (
            <li className="order-step" key={index}>
              <div className="order-step-top">
                <span className="order-step-number" aria-hidden="true">{index + 1}</span>
              </div>
              <div className="order-step-body">
              <h3>{step.title}</h3>
              {step.detail && <p>{step.detail}</p>}
              {step.items && (
                <ul className="order-step-details">
                  {step.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              )}
              </div>
            </li>
          ))}
        </ol>
        <div className="order-delivery-note">
          <p>
            <strong>{t.howToOrder.deliveryLabel}</strong>
            <span>{t.howToOrder.deliveryMessage}</span>
          </p>
          <p className="order-message-prompt">{t.howToOrder.messageToOrder}</p>
          <a className="btn btn-whatsapp" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon />
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
import { socials } from "../config/siteConfig";
import { WhatsAppIcon } from "./icons/SocialIcons";

const whatsappUrl = socials.find((social) => social.id === "whatsapp")?.url ?? "#";

