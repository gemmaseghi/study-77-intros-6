// Browser timing starts after a Vue DOM update.
// These are not calibrated physical display-onset measurements.

import { metadata, variant } from "./variants";
import { prepareTextForStorage } from "./textStorage";

let active = null;
let sequence = 0;

export default {
  computed: {
    variant() {
      return variant;
    }
  },

  mounted() {
    if (
      !this.$options.computed ||
      !this.$options.computed.timingPhase
    ) {
      return;
    }

    const magpie = this.$magpie;

    if (!magpie._instrumented) {
      magpie._instrumented = true;

      // Ensure every outgoing result row has the same fields.
      if (typeof magpie.getAllData === "function") {
        const originalGetAllData = magpie.getAllData.bind(magpie);

        magpie.getAllData = () => {
          const rows = originalGetAllData();

          if (
            !Array.isArray(rows) ||
            rows.length === 0 ||
            rows.some(
              row =>
                row === null ||
                typeof row !== "object" ||
                Array.isArray(row)
            )
          ) {
            throw new Error(
              "Expected a non-empty array of result objects."
            );
          }

          // Collect every field used anywhere in this submission.
          const allKeys = [
            ...new Set(
              rows.flatMap(row => Object.keys(row))
            )
          ];

          // Keep existing values; fill missing/undefined fields with NA.
          return rows.map(row =>
            Object.fromEntries(
              allKeys.map(key => [
                key,
                row[key] === undefined ? "NA" : row[key]
              ])
            )
          );
        };
      }

      const add = magpie.addTrialData.bind(magpie);

      magpie.addTrialData = data =>
        add(
          prepareTextForStorage({
            ...metadata,
            event_sequence: ++sequence,
            ...data
          })
        );

      const next = magpie.nextScreen.bind(magpie);

      magpie.nextScreen = (...args) => {
        if (active) {
          active.closeTiming();
        }

        return next(...args);
      };

      magpie.addExpData(metadata);
    }

    this._timingContext = {
      component: this.$options.name,
      trial_id: this.trial ? this.trial.trial_id : null,
      round_number: this.roundNumber || null
    };

    this._timingGeneration = 0;

    this._visibilityListener = () => {
      this.accountVisible();

      this.logEvent("visibility_change", {
        visibility: document.visibilityState,
        phase: this.timingPhase
      });
    };

    document.addEventListener(
      "visibilitychange",
      this._visibilityListener
    );

    this.$watch(
      "timingPhase",
      () => {
        this.closeTiming();
        this.beginTiming();
      },
      { sync: true }
    );

    this.beginTiming();
  },

  beforeDestroy() {
    if (this._visibilityListener) {
      document.removeEventListener(
        "visibilitychange",
        this._visibilityListener
      );
    }

    this.closeTiming();
  },

  methods: {
    logEvent(event, extra = {}) {
      this.$magpie.addTrialData({
        trial_type: "instrumentation",
        row_type: "event",
        ...this._timingContext,
        event,
        timestamp_ms: Date.now(),
        session_elapsed_ms: performance.now(),
        ...extra
      });
    },

    beginTiming() {
      const generation = ++this._timingGeneration;

      this.$nextTick(() => {
        if (
          this._isDestroyed ||
          generation !== this._timingGeneration
        ) {
          return;
        }

        this._phaseClock = {
          name: this.timingPhase,
          start: performance.now(),
          epoch: Date.now(),
          last: performance.now(),
          visible: 0,
          wasVisible: !document.hidden,
          attempt: this.timingPhase.startsWith("test_")
            ? this.testAttempt || null
            : null
        };

        if (this.timingPhase === "awareness_slider") {
          this.confidenceStarted = this._phaseClock.start;
        }

        active = this;

        this.logEvent("phase_started", {
          phase: this.timingPhase,
          test_attempt: this._phaseClock.attempt
        });
      });
    },

    accountVisible() {
      const clock = this._phaseClock;

      if (!clock) return;

      const now = performance.now();

      if (clock.wasVisible) {
        clock.visible += now - clock.last;
      }

      clock.last = now;
      clock.wasVisible = !document.hidden;
    },

    closeTiming() {
      ++this._timingGeneration;

      const clock = this._phaseClock;

      if (!clock) return;

      this.accountVisible();

      this.$magpie.addTrialData({
        trial_type: "instrumentation",
        row_type: "phase_timing",
        ...this._timingContext,
        phase: clock.name,
        test_attempt: clock.attempt,
        phase_started_at_ms: clock.epoch,
        phase_ended_at_ms: Date.now(),
        duration_ms: performance.now() - clock.start,
        visible_duration_ms: clock.visible
      });

      this._phaseClock = null;

      if (active === this) {
        active = null;
      }
    }
  }
};