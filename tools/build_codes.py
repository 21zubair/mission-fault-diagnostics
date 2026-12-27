#!/usr/bin/env python3
"""Public codes: reads the list below, asks GitHub for licence, language, stars and last change, and writes data/codes.json.
Run: python tools/build_codes.py     (needs the GitHub command line tool gh)
A line is: owner/name | what it does | methods it belongs to (beginning of the name in data/methods.json, separated by ;)"""
import datetime, json, subprocess, time
from pathlib import Path
OUT = Path(__file__).resolve().parent.parent / "data/codes.json"
LIST = """
# Fault diagnosis: comparisons and collections
ZhaoZhibin/UDTL | Transfer learning compared fairly on several public sets, from a review paper | Matching statistics; Domain adversarial
Feaxure-fresh/TL-Fault-Diagnosis-Library | Many domain adaptation and generalisation methods in one library | Domain adversarial; Domain generali; Matching statistics
xiaoyiming1999/DG-for-RMFD | Domain generalisation methods from a survey, on rotating machines | Domain generali
zhanghuanwang1/UDTL_multi_domain | Transfer from several source machines at once | Matching statistics
liguge/Journals-of-Prognostics-and-Health-Management | Which journals publish fault diagnosis |
hustcxl/Deep-learning-in-PHM | Reading list on deep learning for diagnosis and remaining life |
liguge/Awesome-large-language-model-for-Prognostics-and-health-management | Reading list on language models for diagnosis | Language model as
Charlie5DH/PredictiveMaintenance-and-Vibration-Resources | Papers and data on vibration analysis |
EPFL-IMOS/picid | Test bench for prognostics and health management methods |
M73ACat/IFD-Preprocessing-Experiment | Does preprocessing help? A small experiment on CWRU | Standardising
nagdevAmruthnath/Predictive-Maintenance | Tutorials on predictive maintenance |
biswajitsahoo1111/rul_codes_open | Remaining life notebooks, step by step | Network for
# Fault diagnosis: one method, one repository
ChenQian0618/TFN | Network whose first layer is a time-frequency transform you can read | Learnable filters
liguge/EWSNet | Wavelet weights that start from physics | Learnable filters; Physics-guided
liguge/WIDAN | Transfer between machines with physics inside | Physics-guided; Domain adversarial
liguge/Deep-Residual-Shrinkage-Networks-for-intelligent-fault-diagnosis-DRSN- | Residual shrinkage network for noisy signals | Residual shrinkage
liguge/1D-Grad-CAM-for-interpretable-intelligent-fault-diagnosis | Shows which part of a signal a 1D network used | Grad-CAM
liguge/xLSTM-for-intelligent-fault-diagnosis-of-rolling-bearings | xLSTM on bearing data | xLSTM
zhiqan/MIXCNN | Convolution with mixed information | 1D CNN
Xiaohan-Chen/bear_fault_diagnosis | Convolution with LSTM on bearings | CNN with LSTM
Xiaohan-Chen/few-shot-fault-diagnosis | Learning from a few examples | Siamese; Meta-learning
Xiaohan-Chen/TFPred | Learns from recordings without labels, then from a few labels | Contrastive learning (
SNBQT/Limited-Data-Rolling-Bearing-Fault-Diagnosis-with-Few-shot-Learning | Siamese network for few examples | Siamese
yeefaydu/Few-shot-Fault-Diagnosis-MAML | Meta-learning on CWRU | Meta-learning
hmvu-nv/Few-shot-via-ensembling-Transformer-with-Mahalanobis-distance | Few examples, transformer and Mahalanobis distance | Vision transformer; Mahalanobis
a1018680161/Few-shot-Transfer-Learning | Few examples across machines | Siamese
CHAOZHAO-1/SDAGN | Domain generalisation when classes are unequal | Domain generali
GuoweiaaZhang/DDDG | Separates machine information from fault information | Domain generali
BdLab405/SDALR | Adaptation without the source data | Source-free
SongYanSDU/GCT-OSDA | Adaptation when new faults appear | Open-set
JiahongChen/FRAN | Unsupervised adaptation across machines | Domain adversarial
qinenergy/syn2real | From simulated bearing faults to real ones | Training on sim
emadeldeen24/CoTMix | Contrastive adaptation for time series | Contrastive learning for; Mixup
he-zh/vibration_gan | GANs that make vibration signals for rare faults | GAN; Conditional and Wass
CQU-ZixuChen/BS-STN | Graph network in space and time with few examples | Spatio-temporal graph
kavianpour/DSAGCN-Bearing-Fault-Diagnosis | Graph convolution with adaptation | Graph convolution
youngpy996/FD-MVLLM | Vibration and a large language model for bearings | Language model as
LGDiMaggio/predictive-maintenance-mcp | Tools that let a language model analyse vibration | Agents
Ninemilo/OpenVigil | Several agents for wind turbine alarms | Agents
tinglixie/msf-rescnn-fd | Joins several sensors in a residual network | Feature-level; ResNet
aresmiki/A-case-of-the-intelligent-bearing-fault-diagnosis | A complete MATLAB case with classical steps | Support vector machine
wargod797/Fault_diagnosis_ballbearing_wavelet | Bearing faults with wavelets in MATLAB | Discrete wavelet
LGDiMaggio/CWRU-bearing-fault-classification-ML | CWRU with classical learning | Random forest
# Remaining useful life
nasa/progpy | NASA's prognosis library: models, filters, prediction with uncertainty | Particle filter; Extended and
jiaxiang-cheng/PyTorch-Transformer-for-RUL-Prediction | Transformer on C-MAPSS | Network for; Transformer
jiaxiang-cheng/PyTorch-LSTM-for-RUL-Prediction | LSTM on C-MAPSS | Network for; LSTM
XinyuanLiao/AttnPINN-for-RUL-Estimation | Attention and physics together | Physics-informed network
TL-UESTC/Domain-Adaptive-Remaining-Useful-Life-Prediction-with-Transformer | Remaining life on another machine | Network for
kpeters/exploring-nasas-turbofan-dataset | C-MAPSS explained with many models | Network for
lucadellalib/bdl-rul-svgd | Remaining life with Bayesian uncertainty | Bayesian neural
mohyunho/ENAS-PdM | Searches the network by evolution | Neural arch
kidozh/prognostic_and_rul_prediction_of_bearing_data | Fault and remaining life on XJTU-SY | Network for
CamDavidsonPilon/lifelines | Survival analysis in Python | Survival; Cox; Weibull
MatthewReid854/reliability | Reliability engineering: Weibull, tests, repairable systems | Weibull
rlabbe/filterpy | Kalman and particle filters, with a book | Kalman; Extended and; Particle filter
# Signal processing
scipy/scipy | Filters, spectra, Hilbert transform, statistics | Fourier transform; Digital filters; Hilbert transform; Power spectral
PyWavelets/pywt | All wavelet transforms | Continuous wavelet; Discrete wavelet; Wavelet packet; Wavelet thresholding
OverLordGoldDragon/ssqueezepy | Synchrosqueezing and wavelets | Synchrosqueezing; Reassigned
kymatio/kymatio | Wavelet scattering for signals and pictures | Wavelet scattering
vrcarva/vmdpy | Variational mode decomposition | Variational mode
DodgeHo/VMD_cpp | Variational mode decomposition in C++ | Variational mode
yunyueye/MVMD | Multivariate variational mode decomposition | Multivariate VMD
ZimoLiao/rvmd | Variational modes for whole fields | Multivariate VMD
HauLiang/AVNCMD | Adaptive chirp mode decomposition | Adaptive chirp
laszukdawid/PyEMD | EMD, EEMD, CEEMDAN | Empirical mode; Ensemble EMD; CEEMDAN

ZhenxianLi/rota-order | Order tracking for rotating machines | Order tracking
dfourer/ASTRES_toolbox | Finds modes in changing signals (MATLAB) | Reassigned; Synchrosqueezing
MVRonkin/dsatools | Many tools for signals in one library |
librosa/librosa | Sound analysis | Short-time Fourier; Cepstrum
speechbrain/speechbrain | Learning with sound, including noise removal |
PyDMD/PyDMD | Dynamic mode decomposition, many versions | Dynamic mode
dynamicslab/pykoopman | Koopman operators from data | Koopman
dynamicslab/pysindy | Finds equations from data | Symbolic regression

sdypy/sdypy | Structural dynamics: modes, frequency response, video | Modal and bump; Video-based
# Entropy, complexity, shape
MattWillFlood/EntropyHub | The largest entropy toolbox: Python, MATLAB, Julia | Sample entropy; Fuzzy entropy; Permutation entropy; Dispersion entropy; Slope entropy; Bubble entropy; Increment entropy; Phase entropy; Attention entropy; Distribution entropy; Multiscale entropy; Refined composite; Composite multiscale; Hierarchical entropy; Multivariate multiscale; Approximate entropy
raphaelvallat/antropy | Quick entropy and fractal measures | Approximate entropy; Spectral entropy; Lempel; Hurst; Fractal dim
notsebastiano/transfer_entropy | Transfer entropy between two signals | Transfer entropy
arthurpessa/ordpy | Ordinal patterns and networks | Permutation entropy; Ordinal
CSchoel/nolds | Lyapunov exponent, Hurst, correlation dimension | Lyapunov; Correlation dim; Hurst
GUDHI/gudhi-devel | Topological data analysis | Persistent
giotto-ai/giotto-tda | Topology with a simple Python interface | Persistent
# Features and time series
blue-yonder/tsfresh | Hundreds of features from time series, with a test for each |
dmbee/seglearn | Windows, features and pipelines for sensors | Windowing
sktime/sktime | One interface for time series learning | Shapelets; Dynamic time
tslearn-team/tslearn | Clustering and warping of time series | Dynamic time; Shapelets
stumpy-dev/stumpy | Matrix profile: finds unusual and repeated pieces | Matrix profile
angus924/minirocket | Very quick time series classification | Kernel networks
thuml/Time-Series-Library | Many deep networks for time series in one frame | TimesNet; Informer; Patch transformer
tensorly/tensorly | Tensor decomposition | Tensor decomp
# Learning
scikit-learn/scikit-learn | Classical machine learning | Support vector machine; Random forest; Principal component; k-means; Isolation forest; Gaussian process; Logistic; Decision tree; Extra trees; k nearest; Naive
dmlc/xgboost | Gradient boosting | Gradient boosting
lightgbm-org/LightGBM | Gradient boosting, very quick | Gradient boosting
PriorLabs/TabPFN | Foundation model for small tables | Table foundation
yzhao062/pyod | Many methods for outliers | Local outlier; Isolation forest; One-class
pytorch/pytorch | Deep learning | 1D CNN; LSTM; Autoencoder
pyg-team/pytorch_geometric | Graph networks | Graph convolution; GraphSAGE; Graph attention; Graph isomorphism; Hypergraph; GNNExplainer
state-spaces/mamba | Mamba, the state space network | State space models
NX-AI/xlstm | Official xLSTM | xLSTM
BlinkDL/RWKV-LM | RWKV language model | RWKV
raminmh/liquid_time_constant_networks | Liquid networks from their authors | Liquid
KindXiaoming/pykan | Kolmogorov-Arnold networks from their authors | Kolmogorov
fangwei123456/spikingjelly | Spiking networks | Spiking
jeshraghian/snntorch | Spiking networks with PyTorch | Spiking
hyperdimensional-computing/torchhd | Computing with very long vectors | Hyperdimensional
reservoirpy/reservoirpy | Reservoir computing | Reservoir
yuqinie98/PatchTST | Patch transformer from its authors | Patch transformer
facebookresearch/flow_matching | Flow matching | Flow matching
lucidrains/denoising-diffusion-pytorch | Diffusion models, also for 1D signals | Diffusion model
QUVA-Lab/escnn | Networks with built-in symmetry | Networks with built-in
# Large models for time series
amazon-science/chronos-forecasting | Chronos: forecasts without training | Time-series found
google-research/timesfm | TimesFM from Google | Time-series found
moment-timeseries-foundation-model/moment | MOMENT: forecasting, classification, anomalies | Time-series found
SalesforceAIResearch/uni2ts | Moirai | Time-series found
huggingface/peft | LoRA and other small adaptations | Low-rank adap
microsoft/graphrag | Knowledge graph with a language model | Knowledge graph with
# Explaining, uncertainty, causes
shap/shap | SHAP | SHAP
marcotcr/lime | LIME | LIME
meta-pytorch/captum | Explanations for PyTorch networks | Integrated grad; Layer-wise; Grad-CAM
scikit-learn-contrib/MAPIE | Conformal prediction | Conformal
interpretml/DiCE | Counterfactual explanations | Counterfactuals
py-why/dowhy | Causal inference | Causal inf
py-why/causal-learn | Causal discovery | Causal disc
jakobrunge/tigramite | Causes in time series | Causal disc; Granger
pgmpy/pgmpy | Bayesian networks | Bayesian network
# Physics, flow, strength
petrobras/ross | Rotordynamics: critical speeds, unbalance, cracks, bearings | Bearing and gear dynamic; Orbit
Kazi-Sher/VibronRotor | Finite elements for rotors in MATLAB | Finite element
OpenFAST/openfast | Whole wind turbines under wind and waves | Digital twin
OpenFOAM/OpenFOAM-dev | Flow simulation (CFD) used in industry and research |
su2code/SU2 | Flow and shape optimisation for aircraft |
FEniCS/dolfinx | Finite elements from equations | Finite element
lululxvi/deepxde | Physics-informed networks and operators | Physics-informed network; Neural operator
neuraloperator/neuraloperator | Neural operators | Neural operator
NVIDIA/physicsnemo | Physics and learning, also for flow | Physics-informed network; Neural operator
rtqichen/torchdiffeq | Neural differential equations | Neural differential
# Decisions, sharing, small computers
flwrlabs/flower | Federated learning | Federated averaging; FedProx
OpenMined/PySyft | Learning on data you cannot see | Differential priv; Secure agg
DLR-RM/stable-baselines3 | Reinforcement learning | Q-learning; Policy gradient
takuseno/d3rlpy | Learning decisions from records only | Offline reinf; Decision transformer
optuna/optuna | Search for good settings | Bayesian opt; Grid and
the-dual-space/pymoo | Several goals at once | Several goals; Genetic; Particle swarm
tensorflow/tflite-micro | Networks on microcontrollers | TinyML
Xilinx/finn | Few-bit networks on FPGA | TinyML; Post-training
PennyLaneAI/pennylane | Quantum machine learning | Quantum
# Data on GitHub
CHAOZHAO-1/HUSTbearing-dataset | HUST bearing data |
CHAOZHAO-1/HUSTgearbox-dataset | HUST gearbox data |
liuzy0708/MCC5-THU-Gearbox-Benchmark-Datasets | Gearbox data with changing speed and load |
liuzy0708/CFD-Datasets | Compound faults of rotating machines |
HouLeiHIT/HIT-dataset | Bearing between two shafts of an engine rig |
ClarkGableWang/JNU-Bearing-Dataset | Jiangnan University bearing data |
WangBiaoXJTU/xjtu-sy-bearing-datasets | XJTU-SY run-to-failure bearings |
VictorBauler/awesome-bearing-dataset | List of bearing data |
phoenixdyf/Opensource_Dataset_Compilation_for_PHM | List of data for prognostics |
srigas/CWRU_Bearing_NumPy | CWRU, cleaned and corrected |
"""

def look(names):
    """The public search of GitHub answers for several repositories at once."""
    q = " ".join("repo:" + n for n in names)
    for i in range(4):
        r = subprocess.run(["gh", "api", "-X", "GET", "search/repositories", "-f", "q=" + q, "-f", "per_page=50"], capture_output=True, text=True)
        if r.returncode == 0:
            return {j["full_name"].lower(): j for j in json.loads(r.stdout)["items"]}
        if "422" in r.stderr + r.stdout and len(names) > 1:
            h = len(names) // 2; return {**look(names[:h]), **look(names[h:])}
        if "422" in r.stderr + r.stdout: return {}
        time.sleep(20)
    return {}


def entry(x, j):
    name, what, meth, group = x
    lic = (j.get("license") or {}).get("spdx_id") or ""
    return dict(repo=j["full_name"], what=what, group=group, methods=meth, lang=j.get("language") or "", lic="" if lic == "NOASSERTION" else lic, own=lic == "NOASSERTION", stars=j["stargazers_count"], last=j["pushed_at"][:10], **({"archived": True} if j["archived"] else {}))

if __name__ == "__main__":
    rows, g = [], ""
    for line in LIST.strip().splitlines():
        if not line.strip(): continue
        if line.startswith("#"): g = line[2:]; continue
        a = [s.strip() for s in line.split("|")]; rows.append((a[0], a[1], [m.strip() for m in a[2].split(";") if m.strip()], g))
    got = {}
    for i in range(0, len(rows), 6): got.update(look([r[0] for r in rows[i:i + 6]])); time.sleep(2.2)
    names = [m["name"] for m in json.loads((OUT.parent / "methods.json").read_text())["methods"]]
    codes = []
    for r in rows:
        c = got.get(r[0].lower()); c = c and entry(r, c)
        if not c: print("Not found:", r[0]); continue
        full = []
        for m in c["methods"]:
            L = sorted((n for n in names if n.startswith(m)), key=len)
            if L: full.append(L[0])
            else: print("No method:", m, "in", r[0])
        c["methods"] = full; codes.append(c)
    OUT.write_text(json.dumps({"updated": datetime.date.today().isoformat(), "codes": codes}, ensure_ascii=False, indent=1) + "\n", encoding="utf-8"); print(len(codes), "codes")
