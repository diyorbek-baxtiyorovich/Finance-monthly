import { Keyboard } from "grammy";

import { BUTTONS } from "../../constants/buttons.js";

export const mainKeyboard = new Keyboard()
  .text(BUTTONS.EXPENSE)
  .text(BUTTONS.INCOME)
  .row()
  .text(BUTTONS.DEBT_GIVEN)
  .text(BUTTONS.DEBT_TAKEN)
  .row()
  .text(BUTTONS.DEBTS)
  .text(BUTTONS.DEBT_PAYMENT)
  .row()
  .text(BUTTONS.TRANSACTIONS)
  .text(BUTTONS.PROFILE)
  .row()
  .text(BUTTONS.REPORT)
  .text(BUTTONS.BALANCE)
  .resized();
