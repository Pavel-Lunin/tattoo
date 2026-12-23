import Image from "next/image";
import Gallery from "./Gallery";
import { contacts, maps, studio, telegram } from "./studio";

const services = [
  ["Художественная татуировка", "От небольшого рисунка до большой композиции. Подберём масштаб и расположение с учётом формы тела."],
  ["Мини-тату", "Разберём, какие детали можно сохранить в маленьком рисунке, чтобы он читался на коже."],
  ["Перекрытие старой татуировки", "Пришлите фото при дневном свете. Мастер оценит плотность пигмента и предложит варианты нового рисунка."],
  ["Коррекция и обновление", "Обсудим, где восстановить контуры, добавить цвет или доработать детали."],
  ["Перекрытие шрамов", "Возможность перекрытия и выбор эскиза обсуждаем индивидуально на консультации."],
  ["Индивидуальный эскиз", "Покажите, что вам нравится, и расскажите о задумке. На основе этих идей мастер разработает ваш эскиз."],
];

const styles = ["Графика", "Японский стиль", "Олдскул", "Традиционный", "Минимализм",
  "Треш-полька", "Дотворк", "Лайнворк", "Чикано", "Акварель", "Блэкворк", "Этнические стили"];

export default function Home() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(studio).replace(/</g, "\\u003c"),
      }} />
      <div className="hero" id="top">
        <Image className="heroPhoto" src="/photos/hero.png" alt="" fill preload sizes="100vw" />
        <header className="wrap">
          <a className="brand" href="#top">BLAGA<span>TATTOO</span></a>
          <nav aria-label="Навигация по сайту">
            <a href="#gallery">Галерея</a>
            <a href="#services">Услуги</a>
            <a href="#studio">Студия</a>
            <a href="#contacts">Контакты</a>
          </nav>
          <a className="city" href="#contacts"><i aria-hidden="true" />Благовещенск</a>
        </header>
        <div className="intro wrap">
          <h1><span className="display">BLAGA<br />TATTOO</span>
            <span className="subtitle">Тату-студия в Благовещенске</span>
          </h1>
          <a className="cta" href="#contact-methods">Записаться <span aria-hidden="true">↗</span></a>
        </div>
        <a className="down" href="#gallery" aria-label="Перейти к галерее">↓</a>
      </div>
      <section id="gallery" className="wrap">
        <div className="row">
          <h2>Идеи для тату</h2>
          <a className="link" href={telegram + "?text=" + encodeURIComponent("Здравствуйте! Можно посмотреть портфолио студии?")}>Запросить портфолио ↗</a>
        </div>
        <Gallery />
        <p className="note">Фото для вдохновения. Работы студии пришлём в Telegram.</p>
        <div className="galleryStyles"><h3>Стили татуировок</h3><ul>{styles.map(style => <li key={style}>{style}</li>)}</ul></div>
      </section>
      <section id="services" className="wrap split">
        <div>
          <h2>Услуги</h2>
          <p>Стоимость зависит от размера и сложности рисунка. Обсудите идею с мастером, чтобы узнать цену.</p>
          <a className="link" href="#contact-methods">Обсудить стоимость ↗</a>
        </div>
        <div>
          {services.map(([name, text]) => (
            <article className="service" key={name}><h3>{name}</h3><p>{text}</p></article>
          ))}
        </div>
      </section>
      <div className="dark">
        <section id="studio" className="wrap split">
          <div className="studioPhoto"><Image fill src="/photos/ink.jpg" sizes="(max-width: 700px) 90vw, 38vw" alt="Подготовка пигмента к сеансу" /></div>
          <div>
            <h2>О студии</h2>
            <p>BLAGA TATTOO — студия на улице Горького в Благовещенске. Приходите со своим рисунком или начните с идеи. Вместе с мастером вы выберете стиль, размер и место для татуировки.</p>

          </div>
        </section>
      </div>
      <section className="wrap split" id="contacts">
        <div>
          <h2>Контакты</h2>
          <address>Благовещенск, ул. Горького, 72<br />2-й этаж, кабинет 29</address>
          <div className="maps">{maps.map(map => <a key={map.name} className="link" href={map.href}>{map.name} ↗</a>)}</div>
        </div>
        <div id="contact-methods">
          <h3>Запись и консультация</h3>
          <p>Выберите удобный мессенджер, чтобы написать мастеру.</p>
          {contacts.map(({ name, href }) => href && (
            <a className="messenger" key={name} href={href}>{name} <span aria-hidden="true">↗</span></a>
          ))}
        </div>
      </section>
      <a className="mobileCta" href="#contact-methods">Выбрать мессенджер <span aria-hidden="true">↗</span></a>
    </main>
  );
}
