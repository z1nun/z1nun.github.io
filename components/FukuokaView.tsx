"use client";

import styles from "@/app/fukuoka/fukuoka.module.css";
import {
  EXPENSES,
  EXPENSE_TOTAL,
  TRIP_DAYS,
  GYUHO_MENU,
  OUT_FLIGHTS,
  RETURN_FLIGHTS,
  CAUTIONS,
  VJW,
  SPOT_CATEGORIES,
  SEASON_TIPS,
  STAYS,
  type Flight,
} from "@/lib/fukuoka-data";
import ScrollFx from "@/components/ScrollFx";

// Left scroll-spy nav items (desktop) — order matches section ids s1..s6.
const NAV = [
  { id: "s2", n: "01", t: "날짜별 일정" },
  { id: "s1", n: "02", t: "여행 경비" },
  { id: "s4", n: "03", t: "숙소" },
  { id: "s5", n: "04", t: "주의사항" },
  { id: "s6", n: "05", t: "입국준비" },
  { id: "s7", n: "06", t: "갈만한 곳" },
  { id: "s8", n: "07", t: "규호 메뉴" },
  { id: "s9", n: "08", t: "우시오 스시" },
] as const;

function FlightCards({ flights }: { flights: readonly Flight[] }) {
  return (
    <div className={styles.flights}>
      {flights.map((f) => (
        <div key={f.flight} className={styles.flight}>
          <div className={styles.flightHead}>
            <b>
              {f.airline} {f.flight}
              {f.confirmed && <span className={styles.flightBadge}>확정</span>}
            </b>
            {f.price1 && <span className={styles.flightPrice}>{f.price1}</span>}
            {f.date && !f.price1 && (
              <span className={styles.flightPrice}>{f.date}</span>
            )}
          </div>
          <div className={styles.flightTime}>
            {f.dep} → {f.arr}
            {f.dur && <span className={styles.flightDur}> · {f.dur}</span>}
          </div>
          {f.baggage && <div className={styles.flightMeta}>{f.baggage}</div>}
          {f.note && <div className={styles.flightNote}>{f.note}</div>}
        </div>
      ))}
    </div>
  );
}

export default function FukuokaView() {
  return (
    <div className={styles.page}>
      <div id="pbar" className={`${styles.pbar} pbar`} aria-hidden />

      {/* left scroll-spy spine (desktop only; display:none < 1024px) */}
      <nav id="fukNav" className="nav" aria-label="섹션">
        {NAV.map((item) => (
          <a key={item.id} href={`#${item.id}`}>
            <span className="n">{item.n}</span>
            <span className="t">{item.t}</span>
          </a>
        ))}
      </nav>

      <header data-hero className={styles.hero}>
        <div className={styles.kicker}>FUKUOKA · 2027.01.12 — 01.15</div>
        <h1>후쿠오카 여행 계획 🏯</h1>
        <div className={styles.lead}>왕복 비행기로 가볍게 다녀오는 3박 4일</div>
      </header>

      <div className={styles.wrap}>
        <div className={`${styles.summaryCard} rv`}>
          <div className={styles.summaryLabel}>🧭 이동 루트</div>
          <div className={styles.summaryBody}>
            <b>춘천 ↔ 인천 T2</b> 공항리무진 (가는 날 05:30 추천 / 오는 날 13시경) ·{" "}
            <b>인천 ↔ 후쿠오카</b> 에어부산 왕복 (가는 날 11:10 출발 · 오는 날
            10:00 출발) — 운전 없이 끝까지 대중교통
          </div>
        </div>

        <section id="s2" className="rv" aria-labelledby="trip-days-title">
          <div className="sechead">
            <div className="secno">01</div>
            <div>
              <h2 id="trip-days-title">🗓 날짜별 일정 · 1/12–1/15</h2>
              <div className="why">한국과 일본은 시차가 없어요. 항공·확정 버스 외 방문 시간은 목표입니다.</div>
            </div>
          </div>
          <nav className={styles.datePick} aria-label="날짜별 바로가기">
            {[
              ["12", "화", "출국 · 유후인"],
              ["13", "수", "유후인 · 하카타"],
              ["14", "목", "후쿠오카 시내"],
              ["15", "금", "귀국"],
            ].map(([date, weekday, label]) => (
              <a key={date} href={`#day-${date}`}><b>1/{date} <small>{weekday}</small></b><span>{label}</span></a>
            ))}
          </nav>
          {TRIP_DAYS.filter((day) => day.title.startsWith("1/11")).map((day) => (
            <details key={day.title} className={styles.dayPrep}>
              <summary><b>{day.title}</b></summary>
              <ul>{day.steps.map((step) => <li key={step.time}>{step.body}</li>)}</ul>
            </details>
          ))}
          <div className={styles.dayStack}>
            {TRIP_DAYS.filter((day) => !day.title.startsWith("1/11")).map((day) => {
              const id = "day-" + day.title.slice(2, 4);
              const [date, title] = day.title.split(" · ", 2);
              return (
                <article id={id} key={day.title} className={styles.dayCard} aria-labelledby={id + "-heading"}>
                  <div className={styles.dayHeader}>
                    <span className={styles.dayDate}>{date}</span>
                    <h3 id={id + "-heading"}>{title}</h3>
                  </div>
                  <ol className={styles.daySteps}>
                    {day.steps.map((step) => (
                      <li key={step.time + step.body} className={styles.dayStep}>
                        <b className={styles.dayTime}>{step.time}</b>
                        <span className={styles.dayBody}>{step.body}</span>
                      </li>
                    ))}
                  </ol>
                  <div className={styles.dayExtras}>
              {day.title.startsWith("1/12") && (
                <p className={styles.dayNote}>마티나 라운지: 면세구역 4층 252번 게이트 맞은편, 06:00–22:00. 적격 현대카드 NOL 실물과 당일 탑승권 필요. 무료는 조건을 충족한 카드 명의자 본인만. <a href="https://img.hyundaicard.com/cpc/cr/CPCCR0201_01.hc?cardWcd=NOLHC">카드 혜택 ↗</a> · <a href="https://www.highwaybus.com/gp/info/busStopInfoDetail?lineId=533&amp;stationCd=1139">유후인행 버스 승차장 안내 ↗</a> · <a href="#s9">저녁 우시오 메뉴 ↓</a></p>
              )}
              {day.title.startsWith("1/13") && (
                <p className={styles.dayNote}><a href="https://owls-cats-forest.com/free/mameshiba-yufuin">마메시바 카페 공식 안내 ↗</a> · <a href="https://www.nishitetsu.jp/bus/highwaybus/rosen/yufuin/">유후인호 시간표 ↗</a> · <a href="https://canalcity.co.jp/event/detail/40">캐널시티 쇼 시간표 ↗</a></p>
              )}
                    {day.title.startsWith("1/14") && <p className={styles.dayNote}><a href="https://namiha.jp/info/">나미하노유 공식 운영시간·요금 ↗</a></p>}
                    {(day.title.startsWith("1/12") || day.title.startsWith("1/15")) && (
                      <details className={styles.dayFlight}>
                        <summary>항공편 상세 보기</summary>
                        <FlightCards flights={day.title.startsWith("1/12") ? OUT_FLIGHTS : RETURN_FLIGHTS} />
                      </details>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section id="s1" className="rv">
          <div className="sechead">
            <div className="secno">02</div>
            <div>
              <h2>💰 여행 경비</h2>
              <div className="why">항공권 · 숙소 · 공항 리무진 · 유후인 고속버스</div>
            </div>
          </div>
          <ul className={`${styles.timeline} rv`}>
            {EXPENSES.map((e, i) => (
              <li key={`${e.title}-${i}`} className={styles.tItem}>
                <span className={styles.tNode} aria-hidden />
                <div className={styles.tContent}>
                  <div className={styles.stepTime}>{e.date}</div>
                  <div className={styles.expRow}>
                    <div className={styles.expBody}>
                      <b>
                        {e.icon} {e.title}
                        {!e.confirmed && (
                          <span className={styles.expTbdTag}>미정</span>
                        )}
                      </b>
                      <span className={styles.expDetail}>{e.detail}</span>
                    </div>
                    <div className={styles.expCostBox}>
                      <div
                        className={`${styles.expCost} ${e.confirmed ? "" : styles.expCostTbd}`}
                      >
                        {e.cost}
                      </div>
                      {e.sub && <div className={styles.expSub}>{e.sub}</div>}
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <div className={styles.expTotal}>
            <span className={styles.expTotalLabel}>예약 비용 참고</span>
            <div className={styles.costRight}>
              <b className={styles.expTotalMain}>{EXPENSE_TOTAL.total}</b>
              <div className={styles.expSub}>{EXPENSE_TOTAL.sub}</div>
            </div>
          </div>
          <div className={styles.costNote}>{EXPENSE_TOTAL.note}</div>
        </section>

        <section id="s4" className="rv">
          <div className="sechead">
            <div className="secno">03</div>
            <div>
              <h2>🏨 숙소</h2>
              <div className="why">유후인 1박 + 하카타 2박 — 이름을 누르면 구글맵이 열려요.</div>
            </div>
          </div>
          <div className={styles.stays}>
            {STAYS.map((s) => (
              <div key={s.booking} className={styles.stay}>
                <div className={styles.stayNight}>
                  {s.night}
                  {s.confirmed && <span className={styles.flightBadge}>확정</span>}
                </div>
                <div className={styles.stayHead}>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.q)}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {s.name} ↗
                  </a>
                  <span className={styles.stayArea}>{s.area}</span>
                </div>
                <div className={styles.stayRoom}>{s.room}</div>
                <div className={styles.stayPriceRow}>
                  <b className={styles.stayPrice}>{s.price}</b>
                  <span className={styles.stayPrice1}>1인 {s.price1}</span>
                  <span className={styles.stayBooking}>{s.booking}</span>
                </div>
                <div className={styles.stayNote}>{s.note}</div>
              </div>
            ))}
          </div>
        </section>

        <section id="s5" className="rv">
          <div className="sechead">
            <div className="secno">04</div>
            <div>
              <h2>⚠️ 주의사항</h2>
              <div className="why">예매 전 꼭 확인할 것들.</div>
            </div>
          </div>
          <div className={styles.facts}>
            {CAUTIONS.map((c) => (
              <div key={c.title} className={styles.fact}>
                <b>{c.title}</b>
                {c.body}
              </div>
            ))}
          </div>
        </section>

        <section id="s6" className="rv">
          <div className="sechead">
            <div className="secno">05</div>
            <div>
              <h2>📱 입국 준비 — Visit Japan Web</h2>
              <div className="why">출발 전 미리 등록하면 입국이 빨라져요.</div>
            </div>
          </div>
          <div className={styles.vjw}>
            <div className={styles.vjwQrBox}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/vjw-qr.png"
                alt="Visit Japan Web 공식 사이트 QR"
                width={116}
                height={116}
                className={styles.vjwQr}
              />
              <div className={styles.vjwQrLabel}>폰 카메라로 스캔 → 바로 등록</div>
            </div>
            <div className={styles.vjwBody}>
              <ul className={styles.vjwPoints}>
                {VJW.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <div className={styles.vjwLinks}>
                {VJW.links.map((l) => (
                  <a key={l.url} href={l.url} target="_blank" rel="noreferrer">
                    {l.label} ↗
                  </a>
                ))}
              </div>
              <div className={styles.vjwBlogs}>
                참고 글:{" "}
                {VJW.blogs.map((b, i) => (
                  <span key={b.url}>
                    {i > 0 && " · "}
                    <a href={b.url} target="_blank" rel="noreferrer">
                      {b.label}
                    </a>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="s7" className="rv">
          <div className="sechead">
            <div className="secno">06</div>
            <div>
              <h2>📍 갈만한 곳</h2>
              <div className="why">
                하카타 기준 (1/12 밤은 유후인) — 이름을 누르면 구글맵이 열려요.
              </div>
            </div>
          </div>

          <div className={styles.facts} style={{ marginBottom: 20 }}>
            {SEASON_TIPS.map((t) => (
              <div key={t.title} className={styles.fact}>
                <b>{t.title}</b>
                {t.body}
              </div>
            ))}
          </div>

          {SPOT_CATEGORIES.map((cat) => (
            <div key={cat.key} className={styles.spotCat}>
              <h3 className={styles.spotCatTitle}>
                {cat.emoji} {cat.title}
                <span className={styles.spotCount}>{cat.spots.length}</span>
              </h3>
              {cat.tip && <p className={styles.spotTip}>{cat.tip}</p>}
              <div className={styles.spots}>
                {cat.spots.map((sp) => (
                  <div key={sp.name} className={`${styles.spot} rv`}>
                    <div className={styles.spotHead}>
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(sp.q)}`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {sp.name} ↗
                      </a>
                      <span className={styles.spotArea}>{sp.area}</span>
                    </div>
                    <div className={styles.spotDesc}>{sp.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>

        <section id="s8" className="rv">
          <div className="sechead">
            <div className="secno">07</div>
            <div>
              <h2>🥩 야키니쿠 규호 메뉴</h2>
              <div className="why">1월 13일 저녁 · 코스, 단품, 음료</div>
            </div>
          </div>
          <div className={styles.gyuPaper} data-menu="gyuho">
          <div className={styles.gyuCover}>
            <p className={styles.gyuEyebrow}>YAKUIN, FUKUOKA <span aria-hidden="true">·</span> YAKINIKU</p>
            <p className={styles.gyuMark} lang="ja">焼肉 牛歩</p>
            <p className={styles.gyuSub}>야키니쿠 규호 <span aria-hidden="true">/</span> 한국어 메뉴</p>
          </div>
          <div className={styles.gyuIntro}>
            <p><b>1월 13일 18:30 방문 목표</b> · 야쿠인오도리역 도보 1분</p>
            <p>16:00–23:00 · 음식 주문 22:00까지 · 화요일 휴무</p>
            <p>메뉴판 6장 한국어판 · 가격은 엔화(세금 포함) · <a href="https://yakiniku-gyuho.com/ko/menu/">공식 메뉴 ↗</a></p>
          </div>
          <div className={styles.gyuPicks}>
            <div><span>첫 방문이라면</span><b>규호 코스</b><small>1인 ¥7,990 · 2인 ¥15,980 (음료 별도)</small></div>
            <div><span>가볍게 먹는다면</span><b>와규 8종 모둠</b><small>¥4,900 · 미니 스키야키와 냉면 추가 추천</small></div>
          </div>
          <nav className={styles.gyuJump} aria-label="규호 메뉴 분류">
            <a href="#gyu-0">코스</a>
            <a href="#gyu-9">고기 단품</a>
            <a href="#gyu-1">고기 초밥</a>
            <a href="#gyu-2">내장·구이</a>
            <a href="#gyu-4">밥·디저트</a>
            <a href="#gyu-5">주류</a>
            <a href="#gyu-8">무알코올</a>
          </nav>
          <div className={styles.gyuGrid}>
            {[0, 9, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
              const category = GYUHO_MENU[i];
              return (
                <div id={`gyu-${i}`} key={category.title} className={i === 0 ? styles.gyuFull : styles.gyuGroup}>
                  <h3>{i === 9 ? "고기 단품" : category.title}</h3>
                  {i === 9 && <p className={styles.gyuNote}>사진에는 없고 공식 메뉴에 있는 항목</p>}
                  <dl className={styles.gyuList}>
                    {category.items.map(({name, price, detail}) => (
                      <div key={name} className={styles.gyuRow}>
                        <dt>{name}</dt><dd>{price}</dd>
                        {detail && <dd className={styles.gyuDetail}>{detail}</dd>}
                      </div>
                    ))}
                  </dl>
                  {category.notes.map(note => <p key={note} className={styles.gyuNote}>{note}</p>)}
                </div>
              );
            })}
          </div>
          </div>
        </section>

        <section id="s9" className="rv" aria-labelledby="ushio-menu-title">
          <div className="sechead">
            <div className="secno">08</div>
            <div>
              <h2 id="ushio-menu-title">🍣 스시 다이닝 우시오</h2>
              <div className="why">1월 12일 저녁 19:00 목표 · 유후인역 도보 약 3분</div>
            </div>
          </div>
          <div className={styles.gyuPaper} data-menu="ushio">
            <div className={styles.gyuCover}>
              <p className={styles.gyuEyebrow}>YUFUIN <span aria-hidden="true">·</span> SUSHI DINING</p>
              <p className={styles.gyuMark} lang="ja">鮨Dining 潮</p>
              <p className={styles.gyuSub}>스시 다이닝 우시오 <span aria-hidden="true">/</span> 한국어 주문 가이드</p>
            </div>
            <div className={styles.gyuIntro}>
              <p><b>1월 12일 19:00 방문 목표</b> · 가와카미 3064-1 2층, 유후인역 도보 약 3분</p>
              <p>식당 예약 미확정 · 현금 지참 권장</p>
              <p>공개 방문 기록에서 확인된 메뉴 위주. 현재 메뉴판과 개별 가격은 매장에서 확인.</p>
            </div>
            <div className={styles.gyuPicks}>
              <div><span>둘이 가면</span><b>도미 초밥 + 토리텐</b><small>초밥은 몇 점씩, 오이타식 닭튀김은 한 접시 나눠 먹기.</small></div>
              <div><span>회가 더 당기면</span><b>모둠회 5종</b><small>먹을 수 있는 생선 종류는 그날 물어보기.</small></div>
            </div>
            <nav className={styles.gyuJump} aria-label="우시오 메뉴 분류">
              <a href="#ushio-sushi">초밥·마키</a><a href="#ushio-sashimi">회</a><a href="#ushio-sides">곁들임</a>
            </nav>
            <div className={styles.gyuGrid}>
              <div id="ushio-sushi" className={styles.gyuGroup}>
                <h3>초밥·마키</h3>
                <dl className={styles.gyuList}>
                  <div className={styles.gyuRow}><dt>도미 초밥 (鯛)</dt><dd>추천</dd></div>
                  <div className={styles.gyuRow}><dt>매실 마키 (梅巻き)</dt><dd>새콤한 맛</dd></div>
                  <div className={styles.gyuRow}><dt>모둠 초밥</dt><dd>가능 여부 문의</dd></div>
                </dl>
              </div>
              <div id="ushio-sashimi" className={styles.gyuGroup}>
                <h3>회</h3>
                <dl className={styles.gyuList}>
                  <div className={styles.gyuRow}><dt>모둠회 5종</dt><dd>둘이 나눠 먹기</dd></div>
                  <div className={styles.gyuRow}><dt>모둠회 3종</dt><dd>과거 후기 참고</dd></div>
                </dl>
              </div>
              <div id="ushio-sides" className={styles.gyuFull}>
                <h3>곁들임</h3>
                <dl className={styles.gyuList}>
                  <div className={styles.gyuRow}><dt>토리텐 (とり天)</dt><dd>추천</dd><dd className={styles.gyuDetail}>오이타식 닭튀김.</dd></div>
                </dl>
                <p className={styles.gyuNote}><a href="https://autoreserve.com/ja/restaurants/TT8wSwULuwdKuXdjKxxn">매장 안내 ↗</a> · <a href="https://qaz001.tistory.com/328">최근 방문 후기 ↗</a> · <a href="https://tabelog.com/oita/A4402/A440201/44011270/dtlmenu/photo/?sby=D">공개 메뉴판 사진(2022) ↗</a></p>
              </div>
            </div>
          </div>
        </section>

        <footer className={styles.footer}>
          ✈️ 에어부산 왕복 항공권 확정 · 리무진·지하철 가격은 2026-10-02 조사 기준 🧡
        </footer>
      </div>

      <ScrollFx
        barSelector="#pbar"
        navSelector="#fukNav a"
        sectionSelector="section[id]"
      />
    </div>
  );
}
