# Lab 7 - From Sequence Diagrams to Code

## Step 1

**(a)** `User` is an actor. It represents the person who starts the transfer, not an object in the program.

**(b)** The returns are messages **3, 5 and 7**.

**(c)** `Wallet` needs `withdraw(amount)` (message 2) and `deposit(amount)` (message 4).

**(d)** The transfer box is lower because the object is created during message 6.

**(e)** The service coordinates two wallets and creates the transfer record. Each wallet only manages its own balance.

## Step 2

Output:

```text
Awa → Moussa: 5000 FCFA
15000 8000
```

## Step 3

**Prediction 1 and observed output:**

```text
Moussa → Awa: 50000 FCFA
65000 8000
```

**Question 2(a).** The service deposits 50000 in Awa's wallet even though Moussa's withdrawal failed. The program creates money by ignoring the withdrawal result.

**Question 2(b).** The missing scenario is a refused withdrawal. The return of `withdraw()` (message 3) decides which path to take.

## Step 4

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant S as service: TransferService
    participant From as from: Wallet
    participant To as to: Wallet
    User->>S: transfer(from, to, 5000)
    S->>From: withdraw(5000)
    From-->>S: accepted?
    alt withdrawal accepted
        S->>To: deposit(5000)
        To-->>S: true
        create participant T as transfer: Transfer
        S->>T: new Transfer(from, to, 5000)
        S-->>User: transfer
    else withdrawal refused
        S-->>User: undefined
    end
```

**Question 3.** The errors are `'t1' is possibly 'undefined'.` and `'t2' is possibly 'undefined'.` The method can now refuse a transfer, so its result might not be a `Transfer`. Optional chaining calls `describe()` only when the result exists.

Corrected output:

```text
Awa → Moussa: 5000 FCFA
15000 8000
undefined
15000 8000
```

## Step 5

**Prediction 2 and observed output with the incorrect order:**

```text
Awa → Moussa: 5000 FCFA
15000 8000
undefined
65000 8000
```

**Question 4.** The incorrect method sends these messages:

1. `to.deposit(amount)`.
2. `from.withdraw(amount)`.
3. If both succeed, `new Transfer(from, to, amount)`.
4. Return the transfer, or `undefined` if either operation failed.

The deposit moved before the withdrawal. When the withdrawal fails, the receiver has already received the money. Returning `undefined` does not undo that deposit.

The correct withdrawal-first method is restored in `transfer.ts`.

## Step 6

**Prediction 3 and observed output:**

```text
2 1000
Water true
Electricity false
Internet true
```

```mermaid
sequenceDiagram
    actor User
    participant P as payer: BillPayer
    participant W as wallet: Wallet
    participant B as bill: Bill
    User->>P: payAll(wallet, bills)
    loop for each bill
        P->>B: getAmount()
        B-->>P: amount
        P->>W: withdraw(amount)
        W-->>P: accepted?
        opt withdrawal accepted
            P->>B: markPaid()
        end
    end
    P-->>User: count
```

**Question 5(a).** I used `opt`: a successful withdrawal marks the bill as paid, while a failed withdrawal needs no extra action.

**Question 5(b).** There is no return arrow for `markPaid()` because it returns `void` and the caller uses no value.

## Step 7

| Diagram | Message | Receiver's class | Method in transfer.ts, with its return type |
|---|---|---|---|
| Step 4 | `withdraw(5000)` | `Wallet` | `withdraw(amount: number): boolean` |
| Step 4 | `deposit(5000)` | `Wallet` | `deposit(amount: number): boolean` |
| Step 4 | `new Transfer(from, to, 5000)` | `Transfer` | `constructor(from: Wallet, to: Wallet, amount: number)`; creates a `Transfer` |
| Step 6 | `getAmount()` | `Bill` | `getAmount(): number` |
| Step 6 | `withdraw(amount)` | `Wallet` | `withdraw(amount: number): boolean` |
| Step 6 | `markPaid()` | `Bill` | `markPaid(): void` |

```mermaid
classDiagram
    direction TB
    class Wallet {
        +withdraw(amount: number) boolean
        +deposit(amount: number) boolean
    }
    class Transfer {
        +Transfer(from: Wallet, to: Wallet, amount: number)
    }
    class TransferService
    class Bill {
        +getAmount() number
        +markPaid() void
    }
    class BillPayer
    TransferService ..> Wallet : uses
    TransferService ..> Transfer : creates
    BillPayer ..> Wallet : uses
    BillPayer ..> Bill : uses
    Transfer --> Wallet : from
    Transfer --> Wallet : to
```

## Part C — final

```mermaid
sequenceDiagram
    actor User
    participant S as service: CashOutService
    participant A as agent: Agent
    participant F as fees: FeePolicy
    participant C as customer: Wallet
    participant N as notifier: Notifier
    User->>S: cashOut(customer, agent, amount)
    S->>A: isOpen()
    A-->>S: open?
    alt agent is closed
        S-->>User: undefined
    else agent is open
        S->>F: getFee(amount)
        F-->>S: fee
        S->>C: withdraw(amount + fee)
        C-->>S: accepted?
        alt withdrawal refused
            S-->>User: undefined
        else withdrawal accepted
            S->>A: receive(amount)
            create participant R as receipt: Receipt
            S->>R: new Receipt(customer, agent, amount, fee)
            opt amount is at least 100000
                S->>C: getOwner()
                C-->>S: owner
                S-)N: sendSMS(owner, amount)
            end
            S-->>User: receipt
        end
    end
```

## Part C — first draft

```mermaid
sequenceDiagram
    actor User
    participant S as service: CashOutService
    participant A as agent: Agent
    participant F as fees: FeePolicy
    participant C as customer: Wallet
    participant N as notifier: Notifier
    User->>S: cashOut(customer, agent, amount)
    S->>A: isOpen()
    A-->>S: open?
    alt agent is closed
        S-->>User: undefined
    else agent is open
        S->>F: getFee(amount)
        F-->>S: fee
        S->>C: withdraw(amount + fee)
        C-->>S: accepted?
        alt withdrawal refused
            S-->>User: undefined
        else withdrawal accepted
            S->>A: receive(amount)
            create participant R as receipt: Receipt
            S->>R: new Receipt(customer, agent, amount, fee)
            opt amount is at least 100000
                S->>C: getOwner()
                C-->>S: owner
                S-)N: sendSMS(owner, amount)
            end
            S-->>User: receipt
        end
    end
```

## Step 9

Output:

```text
Awa cashed out 20000 FCFA at Kiosk Médina, fee 200 FCFA
undefined
SMS to Awa: cash-out of 150000 FCFA
Awa cashed out 150000 FCFA at Kiosk Médina, fee 1500 FCFA
undefined
28300 170000
```

## Step 10

**Question 7(a).** I kept the first draft unchanged. I checked the order of the calls, the closed-agent and refused-withdrawal paths, the fee, receipt creation and the SMS threshold against the code.

The notifier prints the SMS request immediately. SMS delivery is not modelled, and the service does not wait for delivery.

**Question 7(b).** Solid arrows show stored references. Dashed arrows show objects used by the service without storing them.

```mermaid
classDiagram
    direction TB
    class CashOutService {
        -FeePolicy fees
        -Notifier notifier
        +cashOut(customer: Wallet, agent: Agent, amount: number) Receipt | undefined
    }
    class Wallet {
        +withdraw(amount: number) boolean
        +getOwner() string
    }
    class Agent {
        +isOpen() boolean
        +receive(amount: number) void
    }
    class FeePolicy {
        +getFee(amount: number) number
    }
    class Notifier {
        +sendSMS(owner: string, amount: number) void
    }
    class Receipt {
        +Receipt(customer: Wallet, agent: Agent, amount: number, fee: number)
    }
    CashOutService --> FeePolicy : fees
    CashOutService --> Notifier : notifier
    CashOutService ..> Wallet : uses
    CashOutService ..> Agent : uses
    CashOutService ..> Receipt : creates
    Receipt --> Wallet : customer
    Receipt --> Agent : agent
```

**Question 7(c).** The last message before refusal is `withdraw(50500)` sent to the customer's wallet. It returns `false`: the balance is only 28300 FCFA. The agent receives nothing.
