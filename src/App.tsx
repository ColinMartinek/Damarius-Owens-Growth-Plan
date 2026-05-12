import React, { useEffect, useMemo, useState } from "react";

const plan = {
  player: "Damarius Owens",
  month: "May 2026",
  formula: "Connection + Motor = Ownership",
  aliases: [
    "Positional Ego Captain",
    "Best Defender",
    "Violent Dude",
    "Motor",
    "Step 1",
  ],

  personal: [
    {
      id: "stay-tapped-in",
      title: "Stay Tapped In",
      detail: "Stay tapped in with SS, staff and teammates daily.",
      target: 7,
      unit: "days",
    },
    {
      id: "positional-ego-chat",
      title: "Positional Ego Captain",
      detail: "Hit the chat daily and lead communication through connection.",
      target: 7,
      unit: "days",
    },
    {
      id: "readiness-awareness",
      title: "Readiness Awareness",
      detail: "Human examples leading to player examples. 3+ per week.",
      target: 3,
      unit: "examples",
    },
    {
      id: "family-matters",
      title: "Family Matters",
      detail: "Come back with a heightened sense of my Step 1 / why.",
      target: 1,
      unit: "follow-up",
    },
    {
      id: "weekly-journaling",
      title: "Weekly Journaling",
      detail:
        "What did I get done? How do I feel about my progress? What do I need to keep attacking?",
      target: 1,
      unit: "entry",
    },
    {
      id: "step-one-follow-up",
      title: "Intentional Step 1 Rep",
      detail: "Specific things I’m doing to get ready to go.",
      target: 1,
      unit: "rep",
    },
  ],

  skill: [
    {
      id: "violent-cutting",
      section: "Offense",
      title: "Violent Cutting",
      detail: "Attack cuts with force, pace and purpose.",
      target: 4,
      unit: "sessions",
    },
    {
      id: "finishing-balance",
      section: "Offense",
      title: "Finishing — Balance",
      detail: "Finish through balance and body control.",
      target: 4,
      unit: "sessions",
    },
    {
      id: "attacking-closeouts",
      section: "Offense",
      title: "Attacking Closeouts",
      detail: "Footwork and recognition emphasis.",
      target: 4,
      unit: "sessions",
    },
    {
      id: "guarding-ball",
      section: "Defense",
      title: "Guarding The Ball",
      detail: "Pride, pressure and commitment on the ball.",
      target: 4,
      unit: "sessions",
    },
    {
      id: "readiness-culture",
      section: "Culture",
      title: "Readiness",
      detail: "Bring readiness into every workout and interaction.",
      target: 7,
      unit: "days",
    },
    {
      id: "three-one-one",
      section: "Workout Standards",
      title: "3-1-1 Elements",
      detail: "Incorporate 3-1-1 elements into all basketball workouts over break.",
      target: 4,
      unit: "sessions",
    },
    {
      id: "daily-makes",
      section: "Workout Standards",
      title: "Daily Makes",
      detail: "Set a number and execute with intention. Daily group chat with JA.",
      target: 7,
      unit: "days",
    },
    {
      id: "intentional-ball-handling",
      section: "Ball Handling",
      title: "Intentional Ball Handling With JA",
      detail: "10-15 minutes, 4x per week.",
      target: 4,
      unit: "sessions",
    },
    {
      id: "defensive-pride-chat",
      section: "Leadership",
      title: "Defensive Pride Group Chat Captain",
      detail: "Lead the way in communication and connection. Weekly follow-up.",
      target: 1,
      unit: "follow-up",
    },
    {
      id: "ruthlessness-hit",
      section: "Film / Mentality",
      title: "Ruthlessness Hit of the Week",
      detail: "NBA Playoff Edition. Weekly follow-up.",
      target: 1,
      unit: "hit",
    },
    {
      id: "devon-video-study",
      section: "Film / Mentality",
      title: "Video Study With Devon",
      detail: "Weekly follow-up and court carry-over conversation.",
      target: 1,
      unit: "study",
    },
    {
      id: "motor-ramp-up",
      section: "Motor",
      title: "10-Minute Motor Ramp-Up",
      detail: "One 10-minute motor ramp-up per week with JA.",
      target: 1,
      unit: "session",
    },
  ],

  live: [
    {
      id: "violent-dude",
      title: "210+ lbs Violent Dude",
      detail: "Build toward a stronger, more violent playing presence.",
      target: 1,
      unit: "check-in",
    },
    {
      id: "tendon-time",
      title: "Every Day Tendon Time",
      detail: "Daily tendon work with consistency.",
      target: 7,
      unit: "days",
    },
    {
      id: "hip-core-awareness",
      title: "Hip/Core Awareness",
      detail: "Every day hip and core awareness.",
      target: 7,
      unit: "days",
    },
    {
      id: "core-hip-mobility",
      title: "Core Strength / Hip Mobility",
      detail: "Core strength and hip mobility work.",
      target: 3,
      unit: "sessions",
    },
    {
      id: "recovery-session",
      title: "Recovery Session",
      detail: "Complete 3x/week recovery session.",
      target: 3,
      unit: "sessions",
    },
    {
      id: "eating-habits",
      title: "Eating Habits + Supplement Usage",
      detail: "Maintain eating habits and supplement usage.",
      target: 7,
      unit: "days",
    },
  ],

  stats: [
    {
      label: "RS%",
      current: 40,
      goal: 45,
      suffix: "%",
    },
    {
      label: "3PT%",
      current: 27.1,
      goal: 38,
      suffix: "%",
    },
    {
      label: "OREB%",
      current: 6,
      goal: 10,
      suffix: "%",
    },
    {
      label: "Vertical",
      current: 0,
      goal: 37,
      suffix: "in+",
    },
    {
      label: "Pull-Up",
      current: 0,
      goal: 310,
      suffix: "lbs",
    },
    {
      label: "Bench",
      current: 0,
      goal: 136,
      suffix: "kg",
    },
  ],

  goals: [
    "Short Term: Undisputed Positional Ego Captain",
    "Short Term: Best defender on our team — undeniable",
    "Break one shooting benchmark per week",
    "Medium Term: Summer recap — I made basketball my number one priority",
    "Medium Term: Shoot 40% from three this summer",
    "Long Term: Ultimate ownership of my Step 1 to affect winning",
    "Long Term: Lead our team in dunks / HDI +10",
    "Goal weight: 205-210",
  ],
};

function getDefaultValues(tasks) {
  return Object.fromEntries(tasks.map((task) => [task.id, 0]));
}

function ProgressBar({ value }) {
  return (
    <div className="progressOuter">
      <div
        className="progressInner"
        style={{ width: `${Math.max(0, Math.min(100, value))}%` }}
      />
    </div>
  );
}

function TaskCard({ item, value, setValue }) {
  const done = value >= item.target;
  const percent = Math.round((Math.min(value, item.target) / item.target) * 100);

  return (
    <div className="taskCard">
      <div className={`taskIcon ${done ? "done" : ""}`}>{done ? "✓" : "•"}</div>

      <div className="taskBody">
        <div className="taskHeader">
          <h3>{item.title}</h3>
          <span className="taskPill">
            {value}/{item.target} {item.unit}
          </span>
        </div>

        <p>{item.detail}</p>

        <div className="taskControls">
          <ProgressBar value={percent} />

          <div className="counterControls">
            <button
              className="minusButton"
              onClick={() => setValue(item.id, Math.max(0, value - 1))}
            >
              −
            </button>

            <div className="counterValue">{value}</div>

            <button
              className="workButton"
              onClick={() => setValue(item.id, value + 1)}
            >
              We Love Work
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ stat }) {
  const progress =
    stat.goal === 0
      ? 0
      : Math.max(0, Math.min(100, (stat.current / stat.goal) * 100));

  return (
    <div className="whiteCard statCard">
      <div className="smallLabel">{stat.label}</div>

      <div className="statRow">
        <div>
          <div className="statNumber">
            {stat.current}
            {stat.suffix}
          </div>
          <div className="statSub">Current</div>
        </div>

        <div className="statRight">
          <div className="statNumber green">
            {stat.goal}
            {stat.suffix}
          </div>
          <div className="statSub">Target</div>
        </div>
      </div>

      <ProgressBar value={progress} />
    </div>
  );
}

export default function App() {
  const allTasks = [...plan.personal, ...plan.skill, ...plan.live];
  const storageKey = `growth-plan-${plan.player
    .replaceAll(" ", "-")
    .toLowerCase()}`;

  function loadSavedData() {
    try {
      const saved = localStorage.getItem(storageKey);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  }

  const savedData = loadSavedData();

  const [activeTab, setActiveTab] = useState(savedData?.activeTab || "personal");
  const [week, setWeek] = useState(savedData?.week || "Week 1");
  const [values, setValues] = useState(() => ({
    ...getDefaultValues(allTasks),
    ...(savedData?.values || {}),
  }));
  const [notes, setNotes] = useState(savedData?.notes || "");
  const [clip, setClip] = useState(savedData?.clip || "");
  const [coachNote, setCoachNote] = useState(savedData?.coachNote || "");
  const [bodyNote, setBodyNote] = useState(savedData?.bodyNote || "");
  const [benchmark, setBenchmark] = useState(savedData?.benchmark || false);
  const [threePointGoal, setThreePointGoal] = useState(
    savedData?.threePointGoal || 0
  );
  const [lastSaved, setLastSaved] = useState(savedData?.lastSaved || "");

  useEffect(() => {
    const saveTime = new Date().toLocaleString();

    const dataToSave = {
      activeTab,
      week,
      values,
      notes,
      clip,
      coachNote,
      bodyNote,
      benchmark,
      threePointGoal,
      lastSaved: saveTime,
    };

    localStorage.setItem(storageKey, JSON.stringify(dataToSave));
    setLastSaved(saveTime);
  }, [
    activeTab,
    week,
    values,
    notes,
    clip,
    coachNote,
    bodyNote,
    benchmark,
    threePointGoal,
    storageKey,
  ]);

  function setValue(id, value) {
    setValues((previous) => ({
      ...previous,
      [id]: Math.max(0, value || 0),
    }));
  }

  function scoreFor(tasks) {
    const total = tasks.reduce((sum, task) => sum + task.target, 0);
    const complete = tasks.reduce(
      (sum, task) => sum + Math.min(values[task.id] || 0, task.target),
      0
    );

    return Math.round((complete / total) * 100);
  }

  const completion = useMemo(() => scoreFor(allTasks), [values]);

  const groupedSkill = plan.skill.reduce((groups, item) => {
    groups[item.section] = groups[item.section] || [];
    groups[item.section].push(item);
    return groups;
  }, {});

  function resetWeek() {
    setValues(getDefaultValues(allTasks));
    setNotes("");
    setClip("");
    setCoachNote("");
    setBodyNote("");
    setBenchmark(false);
    setThreePointGoal(0);
    localStorage.removeItem(storageKey);
  }

  const weekOptions = Array.from({ length: 28 }, (_, index) => `Week ${index + 1}`);

  return (
    <div className="app">
      <header className="hero">
        <MotorBackground />

        <div className="heroContent">
          <div>
            <span className="monthTag">{plan.month}</span>

            <h1>
              <span>{plan.player}</span>
              <br />
              <em>Live Growth Plan</em>
            </h1>

            <div className="formula">{plan.formula}</div>

            <div className="aliasRow">
              {plan.aliases.map((alias) => (
                <span key={alias}>{alias}</span>
              ))}
            </div>
          </div>

          <div className="scoreCard">
            <div className="scoreTop">
              <div>
                <div className="smallLabel">Weekly Completion</div>
                <div className="scoreNumber">{completion}%</div>
              </div>

              <div className="trophy">🏆</div>
            </div>

            <ProgressBar value={completion} />

            <div className="miniGrid">
              <div>
                <strong>{scoreFor(plan.personal)}%</strong>
                <span>Connection</span>
              </div>

              <div>
                <strong>{scoreFor(plan.skill)}%</strong>
                <span>Motor</span>
              </div>

              <div>
                <strong>{scoreFor(plan.live)}%</strong>
                <span>Body</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="main">
        <div className="toolbar">
          <div className="toolbarLeft">
            <select value={week} onChange={(event) => setWeek(event.target.value)}>
              {weekOptions.map((weekOption) => (
                <option key={weekOption}>{weekOption}</option>
              ))}
            </select>

            <span className="savedBadge">
              Auto-saved{lastSaved ? `: ${lastSaved}` : ""}
            </span>
          </div>

          <div className="toolbarRight">
            <button className="primaryButton" onClick={() => window.print()}>
              Print / Save Snapshot
            </button>

            <button className="secondaryButton" onClick={resetWeek}>
              Reset Week
            </button>
          </div>
        </div>

        <nav className="tabs">
          {[
            ["personal", "Connection"],
            ["skill", "Motor Work"],
            ["live", "Body + Readiness"],
            ["stats", "Benchmarks + Goals"],
            ["review", "Weekly Review"],
          ].map(([key, label]) => (
            <button
              key={key}
              className={activeTab === key ? "active" : ""}
              onClick={() => setActiveTab(key)}
            >
              {label}
            </button>
          ))}
        </nav>

        {activeTab === "personal" && (
          <section className="cardGrid">
            {plan.personal.map((item) => (
              <TaskCard
                key={item.id}
                item={item}
                value={values[item.id]}
                setValue={setValue}
              />
            ))}
          </section>
        )}

        {activeTab === "skill" && (
          <section>
            {Object.entries(groupedSkill).map(([section, items]) => (
              <div key={section} className="skillSection">
                <h2>
                  <span>★</span>
                  {section}
                </h2>

                <div className="cardGrid">
                  {items.map((item) => (
                    <TaskCard
                      key={item.id}
                      item={item}
                      value={values[item.id]}
                      setValue={setValue}
                    />
                  ))}
                </div>
              </div>
            ))}
          </section>
        )}

        {activeTab === "live" && (
          <section className="cardGrid">
            {plan.live.map((item) => (
              <TaskCard
                key={item.id}
                item={item}
                value={values[item.id]}
                setValue={setValue}
              />
            ))}
          </section>
        )}

        {activeTab === "stats" && (
          <section>
            <div className="statGrid">
              {plan.stats.map((stat) => (
                <StatCard key={stat.label} stat={stat} />
              ))}
            </div>

            <div className="whiteCard goalsCard">
              <h2>Goals</h2>

              <div className="goalGrid">
                {plan.goals.map((goal, index) => (
                  <div key={goal} className="goalBox">
                    <strong>0{index + 1}</strong>
                    <p>{goal}</p>
                  </div>
                ))}
              </div>

              <div className="bottomGrid">
                <label className="checkBoxRow">
                  <input
                    type="checkbox"
                    checked={benchmark}
                    onChange={(event) => setBenchmark(event.target.checked)}
                  />
                  Break one shooting benchmark this week?
                </label>

                <div className="winBox">
                  <label>Progress toward 40% from three</label>

                  <div>
                    <ProgressBar value={threePointGoal} />

                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={threePointGoal}
                      onChange={(event) =>
                        setThreePointGoal(Number(event.target.value))
                      }
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {activeTab === "review" && (
          <section>
            <div className="whiteCard reviewCard">
              <h2>Weekly Reflection</h2>

              <textarea
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                placeholder="What did I get done? How do I feel about my progress? What do I need to keep attacking?"
              />
            </div>

            <div className="noteGrid">
              <div className="whiteCard noteCard">
                <h3>Ruthlessness Hit of the Week</h3>
                <p>
                  Drop a link or note that captures ruthlessness, physicality,
                  response or motor.
                </p>

                <input
                  value={clip}
                  onChange={(event) => setClip(event.target.value)}
                  placeholder="Paste clip link or note"
                />
              </div>

              <div className="whiteCard noteCard">
                <h3>Coach / Staff Follow-Up</h3>
                <p>
                  Record the coach, staff member or teammate you connected with
                  and the main takeaway.
                </p>

                <input
                  value={coachNote}
                  onChange={(event) => setCoachNote(event.target.value)}
                  placeholder="Person + takeaway"
                />
              </div>

              <div className="whiteCard noteCard">
                <h3>Body Work Note</h3>
                <p>
                  Track tendon time, hip/core awareness, recovery, soreness,
                  readiness or eating habits.
                </p>

                <input
                  value={bodyNote}
                  onChange={(event) => setBodyNote(event.target.value)}
                  placeholder="Readiness note"
                />
              </div>
            </div>
          </section>
        )}
      </main>

      <AppStyles />
    </div>
  );
}

function MotorBackground() {
  return (
    <div className="motorBackground" aria-hidden="true">
      <div className="engineVideoLayer">
        <div className="realEngine engineFront">
          <div className="engineShadow" />
          <div className="valveCover" />
          <div className="oilCap" />
          <div className="intakeManifold" />
          <div className="manifoldTube tubeOne" />
          <div className="manifoldTube tubeTwo" />
          <div className="manifoldTube tubeThree" />
          <div className="manifoldTube tubeFour" />
          <div className="engineCore" />
          <div className="engineFin finOne" />
          <div className="engineFin finTwo" />
          <div className="engineFin finThree" />
          <div className="turboHousing" />
          <div className="turboFan" />
          <div className="pulley pulleyOne" />
          <div className="pulley pulleyTwo" />
          <div className="belt" />
          <div className="exhaustPipe exhaustOne" />
          <div className="exhaustPipe exhaustTwo" />
          <div className="spark sparkA" />
          <div className="spark sparkB" />
          <div className="spark sparkC" />
          <div className="spark sparkD" />
        </div>

        <div className="realEngine engineBack">
          <div className="engineShadow" />
          <div className="valveCover" />
          <div className="oilCap" />
          <div className="intakeManifold" />
          <div className="manifoldTube tubeOne" />
          <div className="manifoldTube tubeTwo" />
          <div className="manifoldTube tubeThree" />
          <div className="manifoldTube tubeFour" />
          <div className="engineCore" />
          <div className="engineFin finOne" />
          <div className="engineFin finTwo" />
          <div className="engineFin finThree" />
          <div className="turboHousing" />
          <div className="turboFan" />
          <div className="pulley pulleyOne" />
          <div className="pulley pulleyTwo" />
          <div className="belt" />
          <div className="exhaustPipe exhaustOne" />
          <div className="exhaustPipe exhaustTwo" />
          <div className="spark sparkA" />
          <div className="spark sparkB" />
          <div className="spark sparkC" />
          <div className="spark sparkD" />
        </div>

        <div className="energyBurst burstOne" />
        <div className="energyBurst burstTwo" />
        <div className="energyBurst burstThree" />
        <div className="rpmArc arcOne" />
        <div className="rpmArc arcTwo" />
        <div className="rpmArc arcThree" />
        <div className="heatWave heatOne" />
        <div className="heatWave heatTwo" />
        <div className="heatWave heatThree" />
        <div className="videoSweep sweepOne" />
        <div className="videoSweep sweepTwo" />
        <div className="videoSweep sweepThree" />
      </div>
    </div>
  );
}

function AppStyles() {
  return (
    <style>{`
      * {
        box-sizing: border-box;
      }

      body {
        margin: 0;
      }

      .app {
        min-height: 100vh;
        background: #eef3f8;
        color: #071F3E;
        font-family: Arial, Helvetica, sans-serif;
      }

      .hero {
        position: relative;
        overflow: hidden;
        background: linear-gradient(135deg, #071F3E 0%, #0A2D5E 62%, #8ED8FF 160%);
        color: white;
        padding: 34px 22px;
      }

      .heroContent {
        position: relative;
        z-index: 2;
        max-width: 1180px;
        margin: 0 auto;
        display: grid;
        grid-template-columns: 1.4fr .8fr;
        gap: 24px;
        align-items: end;
      }

      .monthTag {
        display: inline-block;
        background: #FDBB30;
        color: #071F3E;
        font-weight: 1000;
        border-radius: 999px;
        padding: 7px 14px;
        font-size: 13px;
        letter-spacing: .5px;
      }

      .hero h1 {
        margin: 16px 0 8px;
        font-size: clamp(34px, 6vw, 68px);
        line-height: .94;
        text-transform: uppercase;
        font-weight: 1000;
        letter-spacing: -2px;
      }

      .hero h1 span {
        color: #FDBB30;
      }

      .hero h1 em {
        color: #8ED8FF;
        font-style: normal;
      }

      .formula {
        margin-top: 16px;
        color: rgba(255,255,255,.82);
        text-transform: uppercase;
        letter-spacing: 3px;
        font-weight: 900;
      }

      .aliasRow {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
        margin-top: 18px;
      }

      .aliasRow span {
        border: 1px solid rgba(255,255,255,.28);
        background: rgba(255,255,255,.11);
        color: white;
        border-radius: 999px;
        padding: 7px 11px;
        font-size: 13px;
        font-weight: 700;
      }

      .scoreCard {
        background: rgba(255,255,255,.96);
        color: #071F3E;
        border-radius: 28px;
        padding: 22px;
        box-shadow: 0 18px 45px rgba(0,0,0,.2);
      }

      .scoreTop {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 16px;
      }

      .scoreNumber {
        font-size: 56px;
        font-weight: 1000;
        margin-top: 8px;
      }

      .smallLabel {
        font-size: 12px;
        font-weight: 900;
        color: #64748b;
        text-transform: uppercase;
        letter-spacing: 1.5px;
      }

      .trophy {
        width: 78px;
        height: 78px;
        border-radius: 22px;
        display: grid;
        place-items: center;
        background: #FDBB30;
        font-size: 38px;
      }

      .miniGrid {
        display: grid;
        grid-template-columns: repeat(3,1fr);
        gap: 10px;
        margin-top: 17px;
      }

      .miniGrid div {
        background: #eef3f8;
        border-radius: 16px;
        padding: 12px;
        text-align: center;
      }

      .miniGrid strong {
        display: block;
        font-weight: 1000;
        font-size: 24px;
      }

      .miniGrid span {
        display: block;
        font-size: 12px;
        font-weight: 900;
        color: #64748b;
        text-transform: uppercase;
        letter-spacing: 1.3px;
      }

      .main {
        max-width: 1180px;
        margin: 0 auto;
        padding: 26px 22px 60px;
      }

      .toolbar {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 14px;
        flex-wrap: wrap;
        margin-bottom: 20px;
      }

      .toolbarLeft,
      .toolbarRight {
        display: flex;
        align-items: center;
        gap: 10px;
        flex-wrap: wrap;
      }

      select,
      input,
      textarea {
        font: inherit;
      }

      select {
        border: 1px solid #cad6e2;
        border-radius: 12px;
        padding: 10px 12px;
        font-weight: 800;
        color: #071F3E;
        background: white;
      }

      .savedBadge {
        border-radius: 999px;
        padding: 9px 12px;
        background: #dcfce7;
        color: #166534;
        font-size: 12px;
        font-weight: 900;
        border: 1px solid #bbf7d0;
      }

      .primaryButton,
      .secondaryButton {
        border-radius: 12px;
        padding: 11px 14px;
        font-weight: 900;
        cursor: pointer;
      }

      .primaryButton {
        border: 0;
        background: #071F3E;
        color: white;
      }

      .secondaryButton {
        border: 1px solid #cad6e2;
        background: white;
        color: #071F3E;
      }

      .tabs {
        display: grid;
        grid-template-columns: repeat(5,1fr);
        gap: 8px;
        background: white;
        border-radius: 18px;
        padding: 8px;
        margin-bottom: 20px;
        box-shadow: 0 6px 18px rgba(7,31,62,.06);
      }

      .tabs button {
        border: 0;
        border-radius: 13px;
        padding: 12px 8px;
        font-weight: 900;
        cursor: pointer;
        background: transparent;
        color: #071F3E;
      }

      .tabs button.active {
        background: #FDBB30;
      }

      .cardGrid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 14px;
      }

      .taskCard {
        background: linear-gradient(135deg, #071F3E 0%, #0A2D5E 58%, #0E4B89 120%);
        color: white;
        border-radius: 22px;
        box-shadow: 0 12px 28px rgba(7,31,62,.22);
        border: 1px solid rgba(142,216,255,.24);
        padding: 16px;
        display: flex;
        gap: 14px;
      }

      .taskIcon {
        width: 42px;
        height: 42px;
        border-radius: 14px;
        display: grid;
        place-items: center;
        background: rgba(142,216,255,.18);
        color: #FDBB30;
        flex: 0 0 auto;
        font-size: 20px;
        font-weight: 1000;
        border: 1px solid rgba(142,216,255,.28);
      }

      .taskIcon.done {
        background: #FDBB30;
        color: #071F3E;
        border: 1px solid rgba(255,255,255,.45);
      }

      .taskBody {
        flex: 1;
        min-width: 0;
      }

      .taskHeader {
        display: flex;
        justify-content: space-between;
        gap: 10px;
        align-items: start;
        flex-wrap: wrap;
      }

      .taskHeader h3 {
        margin: 0;
        font-size: 17px;
        font-weight: 1000;
      }

      .taskPill {
        border-radius: 999px;
        background: rgba(253,187,48,.16);
        border: 1px solid rgba(253,187,48,.38);
        padding: 6px 10px;
        font-size: 12px;
        font-weight: 900;
        color: #FDBB30;
      }

      .taskBody p {
        margin: 6px 0 13px;
        color: rgba(255,255,255,.78);
        line-height: 1.45;
        font-size: 14px;
      }

      .taskControls {
        display: grid;
        grid-template-columns: 1fr auto;
        gap: 14px;
        align-items: center;
      }

      .counterControls {
        display: flex;
        align-items: center;
        gap: 8px;
        flex-wrap: nowrap;
      }

      .minusButton {
        border: 1px solid rgba(142,216,255,.35);
        border-radius: 12px;
        width: 38px;
        height: 38px;
        font-weight: 1000;
        cursor: pointer;
        background: rgba(255,255,255,.10);
        color: white;
        font-size: 20px;
        line-height: 1;
      }

      .counterValue {
        min-width: 38px;
        height: 38px;
        border-radius: 12px;
        background: rgba(255,255,255,.10);
        display: grid;
        place-items: center;
        font-weight: 1000;
        color: white;
        border: 1px solid rgba(142,216,255,.30);
      }

      .workButton {
        border: 0;
        border-radius: 12px;
        padding: 11px 14px;
        font-weight: 1000;
        cursor: pointer;
        background: #FDBB30;
        color: #071F3E;
        box-shadow: 0 6px 16px rgba(253,187,48,.34);
        white-space: nowrap;
      }

      .progressOuter {
        height: 10px;
        background: #dce6f0;
        border-radius: 999px;
        overflow: hidden;
        width: 100%;
      }

      .progressInner {
        height: 100%;
        background: linear-gradient(90deg,#FDBB30,#8ED8FF);
        border-radius: 999px;
        transition: width .2s ease;
      }

      .skillSection h2 {
        margin: 20px 0 10px;
        display: flex;
        align-items: center;
        gap: 10px;
        font-size: 24px;
        text-transform: uppercase;
        font-weight: 1000;
      }

      .skillSection h2 span {
        width: 38px;
        height: 38px;
        border-radius: 13px;
        background: #FDBB30;
        display: grid;
        place-items: center;
      }

      .whiteCard {
        background: white;
        border-radius: 22px;
        box-shadow: 0 10px 30px rgba(7,31,62,.10);
        border: 1px solid rgba(7,31,62,.08);
      }

      .statGrid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 14px;
      }

      .statCard {
        padding: 20px;
      }

      .statRow {
        display: flex;
        justify-content: space-between;
        gap: 16px;
        align-items: end;
        margin: 18px 0;
      }

      .statNumber {
        font-size: 38px;
        font-weight: 1000;
      }

      .statNumber.green {
        color: #16a34a;
      }

      .statSub {
        color: #64748b;
        font-weight: 800;
      }

      .statRight {
        text-align: right;
      }

      .goalsCard {
        padding: 20px;
        margin-top: 16px;
      }

      .goalsCard h2,
      .reviewCard h2 {
        margin-top: 0;
        text-transform: uppercase;
        font-weight: 1000;
      }

      .goalGrid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 12px;
        margin-top: 14px;
      }

      .goalBox {
        background: #eef3f8;
        border-radius: 16px;
        padding: 16px;
        font-weight: 850;
      }

      .goalBox strong {
        color: #FDBB30;
        font-weight: 1000;
      }

      .goalBox p {
        margin: 8px 0 0;
      }

      .bottomGrid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 14px;
        margin-top: 14px;
      }

      .checkBoxRow,
      .winBox {
        background: #f8fafc;
        border-radius: 16px;
        padding: 16px;
        font-weight: 900;
      }

      .checkBoxRow {
        display: flex;
        align-items: center;
        gap: 10px;
      }

      .winBox > div {
        display: grid;
        grid-template-columns: 1fr 84px;
        gap: 12px;
        align-items: center;
        margin-top: 12px;
      }

      .winBox input,
      .noteCard input {
        border: 1px solid #cad6e2;
        border-radius: 12px;
        padding: 9px 10px;
        font-weight: 900;
        color: #071F3E;
        width: 100%;
      }

      .reviewCard {
        padding: 20px;
      }

      textarea {
        min-height: 150px;
        resize: vertical;
        border: 1px solid #cad6e2;
        border-radius: 16px;
        padding: 14px;
        width: 100%;
        font-size: 15px;
      }

      .noteGrid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 14px;
        margin-top: 14px;
      }

      .noteCard {
        padding: 18px;
      }

      .noteCard h3 {
        margin-top: 0;
      }

      .noteCard p {
        margin: 6px 0 13px;
        color: #526173;
        line-height: 1.45;
        font-size: 14px;
      }

      .motorBackground {
        position: absolute;
        inset: 0;
        z-index: 1;
        pointer-events: none;
        overflow: hidden;
        opacity: 1;
      }

      .engineVideoLayer {
        position: absolute;
        inset: -8%;
        background:
          radial-gradient(circle at 18% 30%, rgba(142,216,255,.25), transparent 28%),
          radial-gradient(circle at 78% 18%, rgba(253,187,48,.24), transparent 30%),
          radial-gradient(circle at 62% 78%, rgba(142,216,255,.18), transparent 34%),
          linear-gradient(135deg, rgba(7,31,62,.05), rgba(7,31,62,.34));
        animation: videoDrift 8s ease-in-out infinite alternate;
      }

      .engineVideoLayer::before {
        content: "";
        position: absolute;
        inset: 0;
        background-image:
          linear-gradient(rgba(142,216,255,.055) 1px, transparent 1px),
          linear-gradient(90deg, rgba(142,216,255,.055) 1px, transparent 1px);
        background-size: 54px 54px;
        opacity: .38;
        animation: gridSlide 12s linear infinite;
      }

      .engineVideoLayer::after {
        content: "";
        position: absolute;
        inset: 0;
        background: linear-gradient(90deg, rgba(7,31,62,.34), transparent 28%, transparent 72%, rgba(7,31,62,.28));
      }

      .realEngine {
        position: absolute;
        width: 760px;
        height: 430px;
        opacity: .44;
        filter: drop-shadow(0 26px 44px rgba(0,0,0,.42));
        animation: realEngineIdle .62s ease-in-out infinite;
      }

      .engineFront {
        right: -78px;
        top: 0;
        transform: rotate(-4deg) scale(1.02);
      }

      .engineBack {
        left: -210px;
        bottom: -112px;
        opacity: .16;
        transform: rotate(8deg) scale(.86);
        animation-delay: -.42s;
      }

      .engineShadow {
        position: absolute;
        left: 104px;
        top: 286px;
        width: 470px;
        height: 80px;
        border-radius: 999px;
        background: radial-gradient(ellipse, rgba(0,0,0,.36), transparent 68%);
        filter: blur(8px);
      }

      .engineCore {
        position: absolute;
        left: 172px;
        top: 146px;
        width: 330px;
        height: 150px;
        border-radius: 34px 28px 38px 34px;
        background:
          linear-gradient(145deg, rgba(255,255,255,.26), transparent 20%),
          linear-gradient(160deg, rgba(142,216,255,.34) 0%, rgba(54,90,124,.62) 32%, rgba(12,38,70,.86) 68%, rgba(5,20,38,.92) 100%);
        border: 1px solid rgba(255,255,255,.22);
        box-shadow:
          inset 18px 18px 38px rgba(255,255,255,.08),
          inset -22px -26px 40px rgba(0,0,0,.42),
          0 18px 36px rgba(0,0,0,.28);
      }

      .engineCore::before {
        content: "";
        position: absolute;
        left: 24px;
        top: 26px;
        right: 24px;
        height: 18px;
        border-radius: 999px;
        background: linear-gradient(90deg, transparent, rgba(255,255,255,.36), transparent);
        opacity: .55;
      }

      .valveCover {
        position: absolute;
        left: 198px;
        top: 74px;
        width: 280px;
        height: 88px;
        border-radius: 30px 30px 18px 18px;
        background:
          linear-gradient(145deg, rgba(255,255,255,.32), transparent 23%),
          linear-gradient(160deg, rgba(253,187,48,.42), rgba(119,88,25,.5) 45%, rgba(30,24,17,.72));
        border: 1px solid rgba(253,187,48,.28);
        box-shadow:
          inset 12px 12px 24px rgba(255,255,255,.12),
          inset -16px -20px 28px rgba(0,0,0,.34),
          0 14px 26px rgba(0,0,0,.28);
      }

      .valveCover::after {
        content: "MOTOR";
        position: absolute;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%);
        font-size: 26px;
        font-weight: 1000;
        letter-spacing: 3px;
        color: rgba(255,255,255,.26);
        text-shadow: 0 2px 6px rgba(0,0,0,.35);
      }

      .oilCap {
        position: absolute;
        left: 420px;
        top: 92px;
        width: 36px;
        height: 36px;
        border-radius: 999px;
        background:
          radial-gradient(circle at 34% 28%, rgba(255,255,255,.56), transparent 20%),
          radial-gradient(circle at 50% 50%, rgba(253,187,48,.92), rgba(92,69,20,.78) 72%);
        box-shadow: inset -5px -7px 10px rgba(0,0,0,.3), 0 5px 12px rgba(0,0,0,.24);
      }

      .intakeManifold {
        position: absolute;
        left: 118px;
        top: 92px;
        width: 108px;
        height: 130px;
        border-radius: 34px;
        background:
          linear-gradient(145deg, rgba(255,255,255,.22), transparent 22%),
          linear-gradient(160deg, rgba(142,216,255,.26), rgba(28,66,105,.66) 56%, rgba(8,24,44,.82));
        box-shadow: inset -12px -16px 22px rgba(0,0,0,.32), 0 12px 24px rgba(0,0,0,.22);
      }

      .manifoldTube {
        position: absolute;
        left: 186px;
        width: 120px;
        height: 22px;
        border-radius: 999px;
        background: linear-gradient(180deg, rgba(255,255,255,.34), rgba(142,216,255,.30) 42%, rgba(7,31,62,.72));
        transform-origin: left center;
        box-shadow: inset 0 -8px 12px rgba(0,0,0,.34), 0 8px 16px rgba(0,0,0,.22);
      }

      .tubeOne {
        top: 112px;
        transform: rotate(10deg);
      }

      .tubeTwo {
        top: 142px;
        transform: rotate(2deg);
      }

      .tubeThree {
        top: 172px;
        transform: rotate(-5deg);
      }

      .tubeFour {
        top: 202px;
        transform: rotate(-13deg);
      }

      .engineFin {
        position: absolute;
        left: 212px;
        width: 260px;
        height: 8px;
        border-radius: 999px;
        background: linear-gradient(90deg, rgba(255,255,255,.34), rgba(142,216,255,.22), rgba(0,0,0,.16));
        box-shadow: 0 4px 8px rgba(0,0,0,.18);
      }

      .finOne {
        top: 184px;
      }

      .finTwo {
        top: 214px;
      }

      .finThree {
        top: 244px;
      }

      .turboHousing {
        position: absolute;
        right: 96px;
        top: 144px;
        width: 134px;
        height: 134px;
        border-radius: 999px;
        background:
          radial-gradient(circle at 38% 30%, rgba(255,255,255,.42), transparent 18%),
          radial-gradient(circle at 50% 50%, rgba(12,41,73,.92) 0 27%, transparent 28%),
          conic-gradient(from 20deg, rgba(255,255,255,.32), rgba(142,216,255,.16), rgba(0,0,0,.32), rgba(253,187,48,.24), rgba(255,255,255,.26));
        box-shadow: inset -12px -18px 28px rgba(0,0,0,.42), inset 8px 8px 20px rgba(255,255,255,.12), 0 16px 28px rgba(0,0,0,.26);
      }

      .turboFan {
        position: absolute;
        right: 126px;
        top: 174px;
        width: 74px;
        height: 74px;
        border-radius: 999px;
        background:
          radial-gradient(circle, rgba(255,255,255,.48) 0 10%, rgba(7,31,62,.35) 11% 22%, transparent 23%),
          conic-gradient(from 0deg, rgba(253,187,48,.8), rgba(142,216,255,.18), rgba(255,255,255,.5), rgba(7,31,62,.18), rgba(253,187,48,.8));
        animation: gearSpin .28s linear infinite;
        opacity: 1;
      }

      .pulley {
        position: absolute;
        border-radius: 999px;
        background:
          radial-gradient(circle at 34% 30%, rgba(255,255,255,.42), transparent 18%),
          radial-gradient(circle, rgba(7,31,62,.72) 0 24%, transparent 25%),
          conic-gradient(rgba(253,187,48,.72), rgba(142,216,255,.28), rgba(0,0,0,.2), rgba(253,187,48,.72));
        box-shadow: inset -8px -10px 16px rgba(0,0,0,.36), 0 10px 18px rgba(0,0,0,.24), 0 0 22px rgba(253,187,48,.18);
        animation: gearSpin .38s linear infinite;
      }

      .pulleyOne {
        left: 70px;
        top: 238px;
        width: 76px;
        height: 76px;
      }

      .pulleyTwo {
        left: 134px;
        top: 282px;
        width: 54px;
        height: 54px;
        animation-duration: .28s;
        animation-direction: reverse;
      }

      .belt {
        position: absolute;
        left: 62px;
        top: 232px;
        width: 150px;
        height: 112px;
        border: 9px solid rgba(8,20,32,.72);
        border-top-color: rgba(253,187,48,.42);
        border-right-color: rgba(142,216,255,.38);
        border-radius: 999px;
        transform: rotate(22deg);
        box-shadow: inset 0 0 12px rgba(255,255,255,.12), 0 8px 16px rgba(0,0,0,.22), 0 0 22px rgba(142,216,255,.14);
        animation: beltGlow .34s ease-in-out infinite;
      }

      .exhaustPipe {
        position: absolute;
        right: 22px;
        height: 28px;
        width: 142px;
        border-radius: 999px;
        background: linear-gradient(180deg, rgba(255,255,255,.34), rgba(99,116,132,.62) 45%, rgba(10,19,27,.88));
        box-shadow: inset -14px -8px 18px rgba(0,0,0,.38), 0 12px 18px rgba(0,0,0,.2);
      }

      .exhaustOne {
        top: 178px;
        transform: rotate(-7deg);
      }

      .exhaustTwo {
        top: 224px;
        transform: rotate(8deg);
      }

      .spark {
        position: absolute;
        width: 14px;
        height: 14px;
        border-radius: 999px;
        background: #FDBB30;
        box-shadow: 0 0 26px rgba(253,187,48,1), 0 0 48px rgba(253,187,48,.35);
        opacity: 0;
        animation: sparkFlash .48s ease-in-out infinite;
      }

      .sparkA {
        right: 72px;
        top: 164px;
      }

      .sparkB {
        right: 44px;
        top: 244px;
        animation-delay: -.24s;
        background: #8ED8FF;
        box-shadow: 0 0 26px rgba(142,216,255,1), 0 0 48px rgba(142,216,255,.35);
      }

      .sparkC {
        left: 186px;
        top: 136px;
        animation-delay: -.12s;
      }

      .sparkD {
        left: 474px;
        top: 118px;
        animation-delay: -.36s;
        background: #8ED8FF;
        box-shadow: 0 0 26px rgba(142,216,255,1), 0 0 48px rgba(142,216,255,.35);
      }

      .energyBurst {
        position: absolute;
        width: 420px;
        height: 420px;
        border-radius: 999px;
        background: radial-gradient(circle, rgba(253,187,48,.18), rgba(142,216,255,.08) 36%, transparent 68%);
        filter: blur(12px);
        opacity: 0;
        animation: burstPulse 1.8s ease-out infinite;
      }

      .burstOne {
        right: 2%;
        top: -18%;
      }

      .burstTwo {
        left: 34%;
        top: 20%;
        animation-delay: -.6s;
        background: radial-gradient(circle, rgba(142,216,255,.18), rgba(253,187,48,.08) 36%, transparent 68%);
      }

      .burstThree {
        left: -12%;
        bottom: -30%;
        animation-delay: -1.2s;
      }

      .rpmArc {
        position: absolute;
        width: 190px;
        height: 190px;
        border-radius: 999px;
        border: 4px solid transparent;
        border-top-color: rgba(253,187,48,.48);
        border-right-color: rgba(142,216,255,.34);
        opacity: .42;
        animation: rpmSpin 1.1s linear infinite;
      }

      .arcOne {
        right: 13%;
        top: 12%;
      }

      .arcTwo {
        right: 26%;
        bottom: 4%;
        width: 130px;
        height: 130px;
        animation-duration: .8s;
        animation-direction: reverse;
      }

      .arcThree {
        left: 8%;
        top: 24%;
        width: 150px;
        height: 150px;
        animation-duration: 1.35s;
        opacity: .28;
      }

      .heatWave {
        position: absolute;
        width: 46vw;
        height: 8px;
        border-radius: 999px;
        background: linear-gradient(90deg, transparent, rgba(253,187,48,.55), rgba(142,216,255,.36), transparent);
        filter: blur(.25px);
        opacity: .64;
        animation: heatMove 2.8s linear infinite;
      }

      .heatOne {
        top: 24%;
        animation-delay: 0s;
      }

      .heatTwo {
        top: 53%;
        animation-delay: -1.1s;
        background: linear-gradient(90deg, transparent, rgba(142,216,255,.54), rgba(253,187,48,.32), transparent);
      }

      .heatThree {
        top: 79%;
        animation-delay: -1.9s;
        opacity: .48;
      }

      .videoSweep {
        position: absolute;
        top: -20%;
        width: 20vw;
        height: 140%;
        transform: skewX(-18deg);
        background: linear-gradient(90deg, transparent, rgba(255,255,255,.11), transparent);
        animation: sweepMove 4.6s linear infinite;
        opacity: .52;
      }

      .sweepOne {
        left: -28%;
        animation-delay: 0s;
      }

      .sweepTwo {
        left: -28%;
        animation-delay: -1.6s;
      }

      .sweepThree {
        left: -28%;
        animation-delay: -3.1s;
      }

      @keyframes realEngineIdle {
        0%, 100% {
          translate: 0 0;
          filter: drop-shadow(0 26px 44px rgba(0,0,0,.42)) brightness(1.02);
        }

        16% {
          translate: 2px -1px;
        }

        32% {
          translate: -2px 1px;
          filter: drop-shadow(0 26px 44px rgba(0,0,0,.42)) brightness(1.12);
        }

        48% {
          translate: 2px 2px;
        }

        64% {
          translate: -1px -2px;
          filter: drop-shadow(0 26px 44px rgba(0,0,0,.42)) brightness(1.06);
        }

        82% {
          translate: 1px 1px;
        }
      }

      @keyframes videoDrift {
        from {
          transform: scale(1) translate3d(0,0,0);
        }

        to {
          transform: scale(1.05) translate3d(-1.5%, 1%, 0);
        }
      }

      @keyframes gridSlide {
        from {
          background-position: 0 0;
        }

        to {
          background-position: 108px 54px;
        }
      }

      @keyframes gearSpin {
        from {
          transform: rotate(0deg);
        }

        to {
          transform: rotate(360deg);
        }
      }

      @keyframes beltGlow {
        0%, 100% {
          opacity: .55;
          filter: brightness(1);
        }

        50% {
          opacity: .95;
          filter: brightness(1.65);
        }
      }

      @keyframes sparkFlash {
        0%, 100% {
          opacity: 0;
          transform: scale(.55);
        }

        35% {
          opacity: .9;
          transform: scale(1.45);
        }

        62% {
          opacity: .25;
          transform: scale(.9);
        }
      }

      @keyframes burstPulse {
        0% {
          opacity: 0;
          transform: scale(.55);
        }

        38% {
          opacity: .42;
        }

        100% {
          opacity: 0;
          transform: scale(1.3);
        }
      }

      @keyframes rpmSpin {
        from {
          transform: rotate(0deg);
        }

        to {
          transform: rotate(360deg);
        }
      }

      @keyframes heatMove {
        0% {
          transform: translateX(-45vw);
          opacity: 0;
        }

        12% {
          opacity: .45;
        }

        86% {
          opacity: .45;
        }

        100% {
          transform: translateX(110vw);
          opacity: 0;
        }
      }

      @keyframes sweepMove {
        from {
          transform: translateX(0) skewX(-18deg);
        }

        to {
          transform: translateX(150vw) skewX(-18deg);
        }
      }

      @media (max-width: 950px) {
        .goalGrid {
          grid-template-columns: repeat(2, 1fr);
        }
      }

      @media (max-width: 850px) {
        .heroContent,
        .cardGrid,
        .tabs,
        .statGrid,
        .bottomGrid,
        .noteGrid {
          grid-template-columns: 1fr;
        }

        .engineFront {
          right: -260px;
          top: 20px;
          transform: scale(.76) rotate(-4deg);
        }

        .engineBack {
          display: none;
        }
      }

      @media (max-width: 600px) {
        .hero {
          padding: 28px 18px;
        }

        .main {
          padding: 22px 16px 50px;
        }

        .taskControls {
          grid-template-columns: 1fr;
        }

        .counterControls {
          width: 100%;
        }

        .workButton {
          flex: 1;
        }

        .goalGrid {
          grid-template-columns: 1fr;
        }

        .hero h1 {
          letter-spacing: -1px;
        }

        .formula {
          letter-spacing: 1.5px;
        }
      }

      @media print {
        button,
        select,
        .savedBadge {
          display: none !important;
        }

        .hero {
          break-inside: avoid;
        }
      }
    `}</style>
  );
}