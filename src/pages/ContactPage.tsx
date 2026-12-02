import { CalendarDays, MapPin } from 'lucide-react'
import { siteContent } from '../content/site'
import Reviews from '../components/Reviews'

function ContactActions() {
  return (
    <div className="contact-actions">
      <p className="contact-kicker">전화와 문자로 먼저 문의해 주세요</p>

      {siteContent.phone ? (
        <div className="contact-phone-wrap">
          <span>전화 / 문자 문의</span>
          <a className="contact-phone" href={`tel:${siteContent.phone}`}>
            {siteContent.phone}
          </a>
        </div>
      ) : (
        <span className="contact-phone is-disabled">전화번호 입력 예정</span>
      )}

      {siteContent.email ? (
        <a className="email-link contact-email" href={`mailto:${siteContent.email}`}>
          {siteContent.email}
        </a>
      ) : (
        <span className="email-link contact-email is-disabled">이메일 주소 입력 예정</span>
      )}

      {siteContent.kakaoUrl ? (
        <a
          className="email-link contact-email"
          href={siteContent.kakaoUrl}
          target="_blank"
          rel="noreferrer"
          hidden
        >
          카카오톡으로 문의하기
        </a>
      ) : (
        <span className="email-link contact-email is-disabled" hidden>
          카카오톡 링크 입력 예정
        </span>
      )}

      <span className="email-link contact-email">
        카카오톡 ID: QC03 (주성준)
      </span>
    </div>
  )
}

function OperatingInfo() {
  return (
    <div className="contact-details" aria-label="운영 정보">
      <div>
        <MapPin size={18} aria-hidden="true" />
        <span>
          활동 스키장
          <strong>{siteContent.location}</strong>
        </span>
      </div>
      <div>
        <CalendarDays size={18} aria-hidden="true" />
        <span>
          활동 시즌
          <strong>{siteContent.season}</strong>
        </span>
      </div>
    </div>
  )
}

function ContactChecklist() {
  return (
    <section className="send-guide">
      <div>
        <p className="eyebrow">문자 문의 안내</p>
        <p className="send-guide-copy">
          전화번호로 문자 문의하실 때 아래 내용을 보내주시면 가능한 일정과 맞춤 강습을 빠르게 안내해 드립니다.
        </p>
      </div>
      <div className="send-guide-example">
        <p style={{ fontSize: '22px' }}><strong>[예시]</strong></p>
        <pre>{`종목: 스키 / 스노보드 중 택1
날짜 및 시간: 1월 1일 10시부터 2시간
스키장: 하이원
수준: 2번 타봤고 A자로 멈출 수 있어요!
인원: 성인 1명, 12살 1명`}</pre>
      </div>
    </section>
  )
}

export function ContactPage() {
  return (
    <div className="page-width interior-page contact-page">
      <section className="page-heading contact-heading">
        <p className="eyebrow">문의하기</p>
        <h1>
          눈 위의 추억을
        </h1>
        <h1>
            <em>예약하세요.</em>
        </h1>
        <p className="lede">
          아래 내용을 보내주시면 가능한 일정과 맞춤 레슨을 안내해 드립니다.
        </p>
      </section>

      <section className="contact-grid" aria-label="문의 방법과 운영 정보">
        <ContactActions />
        <OperatingInfo />
      </section>

      <ContactChecklist />

      <Reviews />
    </div>
  )
}