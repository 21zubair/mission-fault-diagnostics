# Multimodal datasets

Different kinds of physics from one machine: vibration with sound, current, temperature or pictures.

[lab:dkind kind=multimodal+sets]

## Who sees what

| Fault | Vibration | Sound | Motor current | Temperature | Picture |
|---|---|---|---|---|---|
| Bearing, early | strong | near the machine only | weak | no | no |
| Bearing, late | strong | strong | weak | yes | heat |
| Broken rotor bar | weak | weak | **strong** | late | no |
| Unbalance | strong | weak | weak | no | video |
| Lack of oil | some | yes, high tones | weak | **strong** | heat |
| Loose foot | strong | rattles | no | no | video |

A rough guide from practice. The right partner is the one that is strong where the first is weak.

## Check first

1. **One trigger for all?** Without it, find a common event, such as the start of the motor.
2. **Same condition?** Sound recorded on Monday and vibration on Tuesday are not one sample.
3. **What if one kind is missing?** Test with each kind taken away. This is [an open question](#research-gaps).
4. **Cost.** Would a cheap second sensor do the same?

Papers: [multimodal methods](#research-multimodal). How to join them: [sensor fusion](#multi-fusion).
