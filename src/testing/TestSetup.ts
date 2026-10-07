type SetupParameters = Record<string, unknown>;
type SetupFunction<T, P extends SetupParameters> = (params: P) => T;

/**
 * A helper for setting up test rigs with easier overrides and guaranteed execution order
 *
 * @export
 * @class TestSetup
 * @template T Setup function
 * @template P Parameters to the setup function
 */
export class TestSetup<T, P extends SetupParameters> {
  private defaults: P;
  private currentParams: P;
  private setupFn: SetupFunction<T, P>;
  private alreadyRanSetup: boolean = false;
  private currentReturn: T | null = null;

  /**
   * Creates an instance of TestSetup.
   *
   * @param {P} defaults the default parameters
   * @param {SetupFunction<T, P>} setup the setup function
   * @memberof TestSetup
   */
  constructor(defaults: P, setup: SetupFunction<T, P>) {
    this.defaults = defaults;
    this.currentParams = defaults;
    this.setupFn = setup;
  }

  /**
   * Overrides some or all of the values to the setup parameters
   *
   * This resets to defaults after calling reset()
   *
   * @param {Partial<P>} newParams parameters to override
   * @memberof TestSetup
   */
  override(newParams: Partial<P>) {
    this.currentParams = {
      ...this.currentParams,
      ...newParams,
    };
  }

  /**
   * Execute the setup passing the current set of parameters
   *
   * @return {*}  {T} The returned value of the setup
   * @memberof TestSetup
   */
  runSetup(): T {
    this.currentReturn = this.setupFn(this.currentParams);
    this.alreadyRanSetup = true;
    return this.currentReturn;
  }

  /**
   * Same as `runSetup()` but makes sure that setup is only called once
   *
   * @return {*}  {T} The returned value of the setup
   * @memberof TestSetup
   */
  runSetupOnce(): T {
    if (!this.alreadyRanSetup) {
      return this.runSetup();
    }

    return this.currentReturn!;
  }

  /**
   * Resets the setup parameters to the defaults and makes `runSetupOnce()` runnable again
   *
   * @memberof TestSetup
   */
  reset() {
    this.currentParams = { ...this.defaults };
    this.alreadyRanSetup = false;
  }
}
