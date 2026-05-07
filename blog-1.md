Ans: Typescript considered "any" as "type safety hole" because when we use any typescript don't check type anymore. typescript compiler blindly trust what you are doing is right.
But when we use "unknown" as type typescript always check the type.
example: let value: unknown ="hello";
         value.toFixed(2);

        typescript will give error. for making it correct you have to use the checking process. which is type narrowing.

        let value: unknown = "hello";

         if (typeof value === "string") {
           console.log(value.toUpperCase());
          }
