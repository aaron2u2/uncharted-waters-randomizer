import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Anchor, Download, Shuffle } from "lucide-react";
import {
  PORTRAITS,
  assignPortraits,
  buildIps,
  inspectRom,
  mateStatHunks,
  mateLevelHunks,
  matePortHunks,
  npcFleetHunks,
  richerNpcHunks,
  rollNpcFleets,
  heroPortHunks,
  rollHeroPort,
  portLocationHunks,
  rollPortLocations,
  PORT_LOC_MODES,
  type PortLocMode,
  startShipHunks,
  rollStartShip,
  SHIP_MODES,
  PORT_NAMES,
  portDevHunks,
  flatDevHunks,
  efficientInvestmentHunks,
  supportHunks,
  supportDevHunks,
  correctionsHunks,
  tradeZoneHunks,
  rollTradeZones,
  ZONE_MODES,
  guildShopHunks,
  rollGuildShops,
  GUILD_ITEM_NAMES,
  relationHunks,
  rollCountryRelations,
  RELATION_MODES,
  tradeGoodHunks,
  clearSpecialtyEconomyHunks,
  clearStapleEconomyHunks,
  clearFigureheadGateHunks,
  clearIndustryGateHunks,
  specialtyPriceLockHunks,
  earlierStartHunks,
  rollTradeGoods,
  tradeGoodLabel,
  appliedSpecialtyBuy,
  appliedStapleBuy,
  nerfGoldHunks,
  GOODS_MODES,
  STAPLE_MODES,
  rollStapleGoods,
  stapleHunks,
  rollPresetPrices,
  applyPresetStaples,
  applyPresetSpecialties,
  assignStapleEconomies,
  presetSellHunks,
  northEuropeCarpetSellHunks,
  presetGoldSkips,
  TRADE_ZONES,
  correctedPortName,
  decodeFlags,
  encodeFlags,
  patchFileName,
  raceChecksum,
  checksumHunks,
  neptuneFigureheadHunks,
  kingQuestHunks,
  kingSummonHunks,
  finalQuestHunks,
  speedHunks,
  startAsCountHunks,
  START_RANKS,
  startGoldHunks,
  startingTelescopeHunks,
  resolveKingQuests,
  kingQuestLabel,
  KING_RANK_LABELS,
  FINAL_QUEST_RANKS,
  MATE_POOLS,
  portraitGivenName,
  portraitName,
  rollMatePorts,
  capitalMatePorts,
  rollPortDev,
  rollPortSupport,
  rollMateStats,
  SUPPORT_MODES,
  type MatePool,
  type RomCheck,
  type SupportMode,
  type RelationMode,
  type GoodsMode,
  type StapleMode,
  type ZoneMode,
  type FlagState,
  type StartGold,
  type StartRank,
  type ShipMode,
  type FinalQuestRank,
} from "@/lib/portrait-shuffle";
import { CAPITAL_CITIES } from "@/lib/place-nations";
import { countryRenameHunks, nationsFromMoves } from "@/lib/country-text";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const [seed, setSeed] = useState("lisbon");
  const [changeHero, setChangeHero] = useState(false);
  const [heroChoice, setHeroChoice] = useState("random");
  const [shuffleMates, setShuffleMates] = useState(false);
  const [matePool, setMatePool] = useState<MatePool>("all");
  const [randomStats, setRandomStats] = useState(false);
  const [matesLevel1, setMatesLevel1] = useState(false);
  const [plantPorts, setPlantPorts] = useState(false);
  const [matesInCapital, setMatesInCapital] = useState(false);
  const [startPort, setStartPort] = useState(false);
  const [shipOn, setShipOn] = useState(false);
  const [shipMode, setShipMode] = useState<ShipMode>("random");
  const [fleetsOn, setFleetsOn] = useState(false);
  const [earlierStart, setEarlierStart] = useState(false);
  const [richerNpcs, setRicherNpcs] = useState(false);
  const [portLoc, setPortLoc] = useState(false);
  const [portLocMode, setPortLocMode] = useState<PortLocMode>("local");
  const [portRename, setPortRename] = useState(false);
  const [portCountries, setPortCountries] = useState(false);
  const [portCapital, setPortCapital] = useState("random");
  const [randomDev, setRandomDev] = useState(false);
  const [flatDev, setFlatDev] = useState(false);
  const [efficientInvestment, setEfficientInvestment] = useState(false);
  const [supportOn, setSupportOn] = useState(false);
  const [supportMode, setSupportMode] = useState<SupportMode>("vanilla");
  const [corrections, setCorrections] = useState(false);
  const [zonesOn, setZonesOn] = useState(false);
  const [zoneMode, setZoneMode] = useState<ZoneMode>("ports");
  const [guildShops, setGuildShops] = useState(false);
  const [relationsOn, setRelationsOn] = useState(false);
  const [relationMode, setRelationMode] = useState<RelationMode>("peace");
  const [goodsOn, setGoodsOn] = useState(false);
  const [stapleMode, setStapleMode] = useState<StapleMode>("none");
  const [randomStapleQty, setRandomStapleQty] = useState(false);
  const [goodsMode, setGoodsMode] = useState<GoodsMode>("shuffle");
  const [noEconomy, setNoEconomy] = useState(false);
  const [noIndustry, setNoIndustry] = useState(false);
  const [specialtyPriceLock, setSpecialtyPriceLock] = useState(false);
  const [nerfGold, setNerfGold] = useState(false);
  const [neptuneBows, setNeptuneBows] = useState(false);
  const [kingQuests, setKingQuests] = useState(false);
  const [kingSummon, setKingSummon] = useState(false);
  const [finalQuest, setFinalQuest] = useState(false);
  const [finalQuestRank, setFinalQuestRank] = useState<FinalQuestRank>("baron");
  const [speedHacks, setSpeedHacks] = useState(false);
  const [startAsCount, setStartAsCount] = useState(false);
  const [startRank, setStartRank] = useState<StartRank>("count");
  const [startGoldOn, setStartGoldOn] = useState(false);
  const [startGold, setStartGold] = useState<StartGold>("2000");
  const [telescope, setTelescope] = useState(false);
  const [spoilerLog, setSpoilerLog] = useState(false);
  const [headered, setHeadered] = useState(true);
  const [romNote, setRomNote] = useState<RomCheck | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  // Off keeps today's rolls. On mixes the seed so the log is a different game.
  const playSeed = spoilerLog ? `${seed.trim() || "lisbon"}\0log` : seed;
  const heroPortrait = changeHero
    ? heroChoice === "random"
      ? "random"
      : Number(heroChoice)
    : "vanilla";
  const assignments = useMemo(
    () =>
      assignPortraits({
        seed: playSeed,
        matePool: shuffleMates ? matePool : null,
        headered,
        heroPortrait,
      }),
    [playSeed, shuffleMates, matePool, headered, heroPortrait],
  );
  const finalQuestInfo =
    FINAL_QUEST_RANKS.find((rank) => rank.id === finalQuestRank) ?? FINAL_QUEST_RANKS[4]!;
  const kingRoll = useMemo(
    () => resolveKingQuests(playSeed, kingQuests && finalQuest ? finalQuestInfo.index : null),
    [playSeed, kingQuests, finalQuest, finalQuestInfo.index],
  );
  const mateRolls = useMemo(() => rollMateStats(playSeed), [playSeed]);
  const matePorts = useMemo(
    () => (plantPorts && matesInCapital ? capitalMatePorts() : rollMatePorts(playSeed)),
    [playSeed, plantPorts, matesInCapital],
  );
  const fleetRoll = useMemo(() => rollNpcFleets(playSeed), [playSeed]);
  const heroPort = useMemo(() => rollHeroPort(playSeed), [playSeed]);
  const separateCountries = portLoc && portRename && portCountries && portLocMode !== "local";
  const portMoves = useMemo(
    () => rollPortLocations(playSeed, portLocMode, portCapital, separateCountries),
    [playSeed, portLocMode, portCapital, separateCountries],
  );
  const nations = useMemo(
    () => (portLoc && portRename && portCountries ? nationsFromMoves(portMoves) : null),
    [portLoc, portRename, portCountries, portMoves],
  );
  const startShip = useMemo(() => rollStartShip(playSeed, shipMode), [playSeed, shipMode]);
  const portDev = useMemo(() => rollPortDev(playSeed), [playSeed]);
  const support = useMemo(() => rollPortSupport(playSeed, supportMode), [playSeed, supportMode]);
  const guild = useMemo(() => rollGuildShops(playSeed), [playSeed]);
  const relations = useMemo(() => rollCountryRelations(playSeed, relationMode), [playSeed, relationMode]);
  const zoneRoll = useMemo(() => rollTradeZones(playSeed, zoneMode), [playSeed, zoneMode]);
  const staples = useMemo(
    () =>
      rollStapleGoods(
        playSeed,
        goodsOn ? stapleMode : "none",
        goodsOn && randomStapleQty,
        goodsOn && goodsMode === "none",
      ),
    [playSeed, goodsOn, stapleMode, randomStapleQty, goodsMode],
  );
  const stapleLists = useMemo(
    () =>
      goodsOn && stapleMode !== "none"
        ? staples.map((zone) => zone.slots.map((slot) => slot.good))
        : null,
    [goodsOn, stapleMode, staples],
  );
  const goods = useMemo(
    () =>
      rollTradeGoods(
        playSeed,
        goodsMode,
        noEconomy,
        corrections,
        zonesOn ? zoneRoll.map((port) => port.zone) : null,
        stapleLists,
        goodsOn,
      ),
    [playSeed, goodsMode, noEconomy, corrections, zonesOn, zoneRoll, stapleLists, goodsOn],
  );
  const presetTable = useMemo(() => rollPresetPrices(playSeed), [playSeed]);
  const pricedStaples = useMemo(() => {
    const priced =
      goodsOn && stapleMode !== "none" ? applyPresetStaples(staples, presetTable) : staples;
    if (!goodsOn || stapleMode === "none") return priced;
    return assignStapleEconomies(priced, playSeed, noEconomy, nerfGold);
  }, [goodsOn, staples, presetTable, stapleMode, playSeed, noEconomy, nerfGold]);
  const pricedGoods = useMemo(
    () => (goodsOn && goodsMode !== "none" ? applyPresetSpecialties(goods, presetTable) : goods),
    [goodsOn, goodsMode, goods, presetTable],
  );
  const supportModeInfo = SUPPORT_MODES.find((mode) => mode.id === supportMode) ?? SUPPORT_MODES[0];
  const portLocModeInfo = PORT_LOC_MODES.find((mode) => mode.id === portLocMode) ?? PORT_LOC_MODES[0];
  const relationModeInfo =
    RELATION_MODES.find((mode) => mode.id === relationMode) ?? RELATION_MODES[0];
  const goodsModeInfo = GOODS_MODES.find((mode) => mode.id === goodsMode) ?? GOODS_MODES[0];
  const stapleModeInfo = STAPLE_MODES.find((mode) => mode.id === stapleMode) ?? STAPLE_MODES[1];
  const zoneModeInfo = ZONE_MODES.find((mode) => mode.id === zoneMode) ?? ZONE_MODES[0];
  const ruinedDev = supportOn && !flatDev ? support.ports.find((port) => port.ruined) : undefined;
  const flags = useMemo<FlagState>(
    () => ({
      changeHero,
      heroPortrait,
      shuffleMates,
      matePool,
      randomStats,
      matesLevel1,
      plantPorts,
      matesInCapital,
      startPort,
      shipOn,
      shipMode,
      fleetsOn,
      richerNpcs,
      portLoc,
      portLocMode,
      portRename,
      portCountries,
      portCapital,
      randomDev,
      flatDev,
      efficientInvestment,
      relationsOn,
      relationMode,
      supportOn,
      supportMode,
      zonesOn,
      zoneMode,
      goodsOn,
      stapleMode,
      randomStapleQty,
      goodsMode,
      noEconomy,
      noIndustry,
      specialtyPriceLock,
      nerfGold,
      guildShops,
      neptuneBows,
      kingQuests,
      kingSummon,
      finalQuest,
      finalQuestRank,
      speedHacks,
      startAsCount,
      startRank,
      startGoldOn,
      startGold,
      telescope,
      corrections,
      earlierStart,
      spoilerLog,
      headered,
    }),
    [
      changeHero,
      heroPortrait,
      shuffleMates,
      matePool,
      randomStats,
      matesLevel1,
      plantPorts,
      matesInCapital,
      startPort,
      shipOn,
      shipMode,
      fleetsOn,
      richerNpcs,
      portLoc,
      portLocMode,
      portRename,
      portCountries,
      portCapital,
      randomDev,
      flatDev,
      efficientInvestment,
      relationsOn,
      relationMode,
      supportOn,
      supportMode,
      zonesOn,
      zoneMode,
      goodsOn,
      stapleMode,
      randomStapleQty,
      goodsMode,
      noEconomy,
      noIndustry,
      specialtyPriceLock,
      nerfGold,
      guildShops,
      neptuneBows,
      kingQuests,
      kingSummon,
      finalQuest,
      finalQuestRank,
      speedHacks,
      startAsCount,
      startRank,
      startGoldOn,
      startGold,
      telescope,
      corrections,
      earlierStart,
      spoilerLog,
      headered,
    ],
  );
  const flagString = useMemo(() => encodeFlags(flags), [flags]);
  const [flagDraft, setFlagDraft] = useState("");
  const [raceCode, setRaceCode] = useState<string | null>(null);
  const [raceStamp, setRaceStamp] = useState("");
  const flagsFromDraft = useRef(false);
  useEffect(() => {
    if (flagsFromDraft.current) {
      flagsFromDraft.current = false;
      return;
    }
    setFlagDraft(flagString);
  }, [flagString]);
  function applyFlags(next: FlagState) {
    setChangeHero(next.changeHero);
    if (next.changeHero) {
      setHeroChoice(next.heroPortrait === "random" ? "random" : String(next.heroPortrait));
    }
    setShuffleMates(next.shuffleMates);
    if (next.shuffleMates) setMatePool(next.matePool);
    setRandomStats(next.randomStats);
    setMatesLevel1(next.matesLevel1);
    setPlantPorts(next.plantPorts);
    setMatesInCapital(next.matesInCapital);
    setStartPort(next.startPort);
    setShipOn(next.shipOn);
    setShipMode(next.shipMode);
    setFleetsOn(next.fleetsOn);
    setRicherNpcs(next.richerNpcs);
    setPortLoc(next.portLoc);
    setPortLocMode(next.portLocMode);
    setPortRename(next.portRename);
    setPortCountries(next.portCountries);
    setPortCapital(next.portCapital);
    setRandomDev(next.randomDev || next.flatDev);
    setFlatDev(next.flatDev);
    setEfficientInvestment(next.efficientInvestment);
    setRelationsOn(next.relationsOn);
    if (next.relationsOn) setRelationMode(next.relationMode);
    setSupportOn(next.supportOn);
    if (next.supportOn) setSupportMode(next.supportMode);
    setZonesOn(next.zonesOn);
    if (next.zonesOn) setZoneMode(next.zoneMode);
    setGoodsOn(next.goodsOn);
    if (next.goodsOn) {
      setStapleMode(next.stapleMode);
      setGoodsMode(next.goodsMode);
      setRandomStapleQty(next.randomStapleQty);
    }
    setNoEconomy(next.noEconomy);
    setNoIndustry(next.noIndustry);
    setSpecialtyPriceLock(next.specialtyPriceLock);
    setNerfGold(next.nerfGold);
    setGuildShops(next.guildShops);
    setNeptuneBows(next.neptuneBows);
    setKingQuests(next.kingQuests);
    setKingSummon(next.kingSummon);
    setFinalQuest(next.finalQuest);
    setFinalQuestRank(next.finalQuestRank);
    setSpeedHacks(next.speedHacks);
    setStartAsCount(next.startAsCount);
    if (next.startAsCount) setStartRank(next.startRank);
    setStartGoldOn(next.startGoldOn);
    if (next.startGoldOn) setStartGold(next.startGold);
    setTelescope(next.telescope);
    setCorrections(next.corrections);
    setEarlierStart(next.earlierStart);
    setSpoilerLog(next.spoilerLog);
    setHeadered(next.headered);
  }
  function onFlagsChange(value: string) {
    const next = decodeFlags(value);
    flagsFromDraft.current = encodeFlags(next) !== flagString;
    setFlagDraft(value);
    applyFlags(next);
  }
  function randomSeed() {
    const alphabet = "abcdefghijkmnpqrstuvwxyz23456789";
    let next = "";
    const bytes = new Uint8Array(8);
    crypto.getRandomValues(bytes);
    for (const byte of bytes) next += alphabet[byte % 32];
    setSeed(next);
  }
  function downloadPatch() {
    const extra = [
      ...(randomStats ? mateStatHunks(playSeed, headered) : []),
      ...(matesLevel1 ? mateLevelHunks(headered) : []),
      ...(plantPorts ? matePortHunks(playSeed, headered, matesInCapital) : []),
      ...(portLoc
        ? portLocationHunks(playSeed, headered, {
            skipHero: startPort,
            skipNpcs: fleetsOn,
            mode: portLocMode,
            rename: portRename,
            capital: portCapital,
            countries: separateCountries,
          })
        : []),
      ...(portLoc && portRename && portCountries ? countryRenameHunks(portMoves, headered) : []),
      ...(startPort ? heroPortHunks(playSeed, headered, portLoc ? portMoves : null) : []),
      ...(shipOn ? startShipHunks(playSeed, shipMode, headered) : []),
      ...(fleetsOn ? npcFleetHunks(playSeed, headered, portLoc ? portMoves : null) : []),
      ...(richerNpcs ? richerNpcHunks(headered) : []),
      ...(flatDev ? flatDevHunks(headered) : randomDev ? portDevHunks(playSeed, headered) : []),
      ...(efficientInvestment ? efficientInvestmentHunks(headered) : []),
      ...(supportOn && !flatDev ? supportDevHunks(support, headered) : []),
      ...(supportOn ? supportHunks(support, headered) : []),
      ...(corrections
        ? correctionsHunks(headered, {
            names:
              portLoc && portRename
                ? new Set(portMoves.filter((move) => move.place).map((move) => move.index))
                : undefined,
            diuZone: portLoc && (portMoves[PORT_NAMES.indexOf("Diu")]?.zone ?? null) !== null,
          })
        : []),
      ...(zonesOn
        ? tradeZoneHunks(
            zoneRoll,
            headered,
            corrections,
            portLoc ? new Set(portMoves.filter((move) => move.zone !== null).map((move) => move.index)) : undefined,
          )
        : []),
      ...(guildShops ? guildShopHunks(playSeed, headered) : []),
      ...(relationsOn ? relationHunks(relations, headered) : []),
      ...(nerfGold
        ? nerfGoldHunks(
            headered,
            !(goodsOn && goodsMode !== "none"),
            !(goodsOn && stapleMode !== "none"),
            goodsOn && (stapleMode !== "none" || goodsMode !== "none")
              ? presetGoldSkips(pricedStaples, goodsMode === "none" ? null : pricedGoods)
              : {},
          )
        : []),
      ...(goodsOn && stapleMode !== "none" ? stapleHunks(pricedStaples, headered, nerfGold) : []),
      ...(goodsOn && stapleMode !== "none"
        ? presetSellHunks(pricedStaples, headered, nerfGold)
        : []),
      ...(goodsOn && goodsMode !== "none" ? northEuropeCarpetSellHunks(pricedStaples, pricedGoods, headered) : []),
      ...(goodsOn && goodsMode !== "none" ? tradeGoodHunks(pricedGoods, headered, nerfGold) : []),
      ...(noEconomy && !(goodsOn && stapleMode !== "none") ? clearStapleEconomyHunks(headered) : []),
      ...(noEconomy && !(goodsOn && goodsMode !== "none") ? clearSpecialtyEconomyHunks(headered) : []),
      ...(noEconomy ? clearFigureheadGateHunks(headered) : []),
      ...(noIndustry ? clearIndustryGateHunks(headered) : []),
      ...(specialtyPriceLock ? specialtyPriceLockHunks(headered) : []),
      ...(neptuneBows ? neptuneFigureheadHunks(headered) : []),
      ...(kingQuests ? kingQuestHunks(playSeed, headered, finalQuest ? finalQuestInfo.index : null) : []),
      ...(kingSummon ? kingSummonHunks(headered) : []),
      ...(finalQuest ? finalQuestHunks(finalQuestInfo.index, headered) : []),
      ...(speedHacks ? speedHunks(headered) : []),
      ...(startAsCount ? startAsCountHunks(startRank, headered) : []),
      ...(startGoldOn ? startGoldHunks(startGold, headered) : []),
      ...(telescope ? startingTelescopeHunks(headered) : []),
      ...(earlierStart ? earlierStartHunks(headered) : []),
    ];
    const code = raceChecksum(extra, headered);
    extra.push(...checksumHunks(code, headered));
    const ips = buildIps(assignments, extra);
    const buffer = new ArrayBuffer(ips.byteLength);
    new Uint8Array(buffer).set(ips);
    const blob = new Blob([buffer], {
      type: "application/octet-stream",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = patchFileName(seed, flags);
    link.click();
    URL.revokeObjectURL(url);
    setRaceCode(code);
    setRaceStamp(`${seed.length}:${seed}|${flagString}`);
  }
  async function onRom(file: File | undefined) {
    if (!file) return;
    const check = inspectRom(new Uint8Array(await file.arrayBuffer()));
    setRomNote(check);
    setFileName(file.name);
    if (check.headered !== null) setHeadered(check.headered);
  }
  function shownPortName(index: number, vanilla: string): string {
    if (portLoc && portRename) {
      const place = portMoves[index]?.place;
      if (place) return place;
    }
    return corrections ? correctedPortName(vanilla) : vanilla;
  }
  function fleetPort(index: number): string {
    return shownPortName(index, PORT_NAMES[index] ?? "Unknown");
  }
  function npcFleetName(index: number): string {
    const portugal = nations?.[0]?.country ?? "Portugal";
    const spain = nations?.[1]?.country ?? "Spain";
    const turkey = nations?.[2]?.country ?? "Turkey";
    if (index <= 5) return `${portugal} ${index}`;
    if (index <= 10) return `${spain} ${index - 5}`;
    if (index <= 15) return `${turkey} ${index - 10}`;
    return `Pirates ${index - 15}`;
  }
  return (
    <main className="mx-auto flex w-full max-w-screen-2xl flex-col gap-8 px-6 py-8 lg:px-10 lg:py-12">
      <header className="flex flex-col gap-4 rounded-lg border border-border bg-surface p-4 sm:p-6">
        <div className="flex items-center gap-3">
          <span className="flex size-11 items-center justify-center rounded-lg bg-primary text-primary-fg">
            <Anchor className="size-5" aria-hidden={true} />
          </span>
          <p className="text-sm font-semibold tracking-wide text-primary uppercase">
            US Super Nintendo
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <h1 className="font-display text-4xl leading-tight text-fg sm:text-5xl">
            Uncharted Waters Randomizer
          </h1>
          <p className="w-full text-lg text-muted">
            This program will create an .ips patch that can be applied to a legally obtained Uncharted
            Waters SNES rom. For more detailed information, please check out the{" "}
            <a
              href="https://tinyurl.com/UWRInfo"
              className="text-primary underline underline-offset-2 hover:text-fg"
            >
              Information Document
            </a>{" "}
            or see the{" "}
            <a
              href="https://github.com/aaron2u2/uncharted-waters-randomizer"
              className="text-primary underline underline-offset-2 hover:text-fg"
            >
              Github source
            </a>
            .
          </p>
        </div>
      </header>
      <section className="flex flex-col gap-5 rounded-lg border border-border bg-surface p-4 sm:p-6">
        <div className="flex flex-col gap-2">
          <label htmlFor="seed" className="text-sm font-semibold text-fg">
            Seed
          </label>
          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              id="seed"
              value={seed}
              onChange={(event) => setSeed(event.target.value)}
              spellCheck={false}
              autoCapitalize="off"
              className="min-h-11 w-full rounded-lg border border-border bg-bg px-3 text-fg outline-none focus:border-primary"
            />
            <button
              type="button"
              onClick={randomSeed}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-border px-4 font-semibold text-fg"
            >
              <Shuffle className="size-4" aria-hidden={true} />
              New seed
            </button>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="flags" className="text-sm font-semibold text-fg">
            Flags
          </label>
          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              id="flags"
              value={flagDraft}
              onChange={(event) => onFlagsChange(event.target.value)}
              onBlur={() => {
                flagsFromDraft.current = false;
                setFlagDraft(flagString);
              }}
              spellCheck={false}
              autoCapitalize="off"
              autoCorrect="off"
              placeholder="None"
              className="min-h-11 w-full min-w-0 rounded-lg border border-border bg-bg px-3 font-mono text-fg outline-none focus:border-primary"
            />
            <button
              type="button"
              onClick={downloadPatch}
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-primary px-4 font-semibold text-primary-fg"
            >
              <Download className="size-4" aria-hidden={true} />
              Download IPS patch
            </button>
          </div>
          {raceCode && raceStamp === `${seed.length}:${seed}|${flagString}` ? (
            <label htmlFor="checksum" className="flex flex-col gap-2">
              <span className="text-sm font-semibold text-fg">Checksum</span>
              <input
                id="checksum"
                readOnly
                value={raceCode}
                onFocus={(event) => event.currentTarget.select()}
                spellCheck={false}
                className="min-h-11 w-full rounded-lg border border-border bg-bg px-3 font-mono text-fg outline-none"
              />
            </label>
          ) : null}
        </div>
        <div className="grid items-start gap-x-8 gap-y-8 lg:grid-cols-3">
          <section className="flex min-w-0 flex-col gap-3">
            <h3 className="border-b border-border pb-2 font-display text-lg text-fg">Characters</h3>
            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={changeHero}
                onChange={(event) => setChangeHero(event.target.checked)}
                className="mt-1 size-4.5 min-h-4.5 min-w-4.5 shrink-0 accent-primary"
              />
              <span>
                <span className="block font-semibold text-fg">Change the Hero's Portrait</span>
                <span className="block text-sm text-muted">
                  Pick the hero's portrait or have it changed randomly! Note that for some storyline
                  events the portrait may revert to Leon Franco.
                </span>
              </span>
            </label>
            {changeHero ? (
              <label className="flex flex-col gap-2 pl-8">
                <span className="sr-only">Hero portrait</span>
                <select
                  value={heroChoice}
                  onChange={(event) => setHeroChoice(event.target.value)}
                  className="min-h-11 rounded-lg border border-border bg-bg px-3 text-fg"
                >
                  <option value="random">Random</option>
                  {PORTRAITS.map((portrait) => (
                    <option value={String(portrait.id)} key={portrait.id}>
                      {portrait.name} ({portrait.id.toString(16).toUpperCase().padStart(2, "0")})
                    </option>
                  ))}
                </select>
              </label>
            ) : null}
            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={shuffleMates}
                onChange={(event) => setShuffleMates(event.target.checked)}
                className="mt-1 size-4.5 min-h-4.5 min-w-4.5 shrink-0 accent-primary"
              />
              <span>
                <span className="block font-semibold text-fg">Shuffle Mate Names/Portraits</span>
                <span className="block text-sm text-muted">
                  The portraits of mates will be shuffled with all unique portraits. Can be designated
                  to only include males or only females, or all available. The names of characters,
                  including created ones for portraits attached to nameless NPCs, are transferred as
                  well.
                </span>
              </span>
            </label>
            {shuffleMates ? (
              <label className="flex flex-col gap-2 pl-8">
                <span className="text-sm font-semibold text-fg">Mate portraits</span>
                <select
                  value={matePool}
                  onChange={(event) => setMatePool(event.target.value as MatePool)}
                  className="min-h-11 rounded-lg border border-border bg-bg px-3 text-fg"
                >
                  {MATE_POOLS.map((pool) => (
                    <option key={pool.id} value={pool.id}>
                      {pool.label}
                    </option>
                  ))}
                </select>
              </label>
            ) : null}
            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={randomStats}
                onChange={(event) => setRandomStats(event.target.checked)}
                className="mt-1 size-4.5 min-h-4.5 min-w-4.5 shrink-0 accent-primary"
              />
              <span>
                <span className="block font-semibold text-fg">Randomize Mate Stats</span>
                <span className="block text-sm text-muted">
                  Mate stats randomized to create a variety of results.
                </span>
              </span>
            </label>
            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={matesLevel1}
                onChange={(event) => setMatesLevel1(event.target.checked)}
                className="mt-1 size-4.5 min-h-4.5 min-w-4.5 shrink-0 accent-primary"
              />
              <span>
                <span className="block font-semibold text-fg">Start Mates at Level 1</span>
                <span className="block text-sm text-muted">
                  Sets all mates' starting sailing and battle levels to 1.
                </span>
              </span>
            </label>
            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={plantPorts}
                onChange={(event) => {
                  setPlantPorts(event.target.checked);
                  if (!event.target.checked) setMatesInCapital(false);
                }}
                className="mt-1 size-4.5 min-h-4.5 min-w-4.5 shrink-0 accent-primary"
              />
              <span>
                <span className="block font-semibold text-fg">Randomize Mate Locations</span>
                <span className="block text-sm text-muted">
                  The starting locations for mates are randomized. At least 4 of them will always be
                  stationary in Northern Europe + Mediterranean, while 10 of them will continue to
                  roam in similar fashion to the vanilla game.
                </span>
              </span>
            </label>
            {plantPorts ? (
              <label className="flex items-start gap-3 pl-8">
                <input
                  type="checkbox"
                  checked={matesInCapital}
                  onChange={(event) => setMatesInCapital(event.target.checked)}
                  className="mt-1 size-4.5 min-h-4.5 min-w-4.5 shrink-0 accent-primary"
                />
                <span>
                  <span className="block text-sm font-semibold text-fg">Start Mates in the Capital</span>
                  <span className="block text-sm text-muted">
                    All mates start in whatever city the capital of the main character is, overriding any
                    randomization. Note that half the mates may leave after the first month, and that the
                    game is not set-up to handle this well so you may have to hire extra mates to get to
                    the one you want.
                  </span>
                </span>
              </label>
            ) : null}
            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={startPort}
                onChange={(event) => setStartPort(event.target.checked)}
                className="mt-1 size-4.5 min-h-4.5 min-w-4.5 shrink-0 accent-primary"
              />
              <span>
                <span className="block font-semibold text-fg">Random Starting Location</span>
                <span className="block text-sm text-muted">
                  You start the game at a random port. There is no guarantee you will be able to enter the port...
                </span>
              </span>
            </label>
          </section>

          <section className="flex min-w-0 flex-col gap-3">
            <h3 className="border-b border-border pb-2 font-display text-lg text-fg">Ports</h3>
            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={randomDev}
                onChange={(event) => {
                  setRandomDev(event.target.checked);
                  if (!event.target.checked) setFlatDev(false);
                }}
                className="mt-1 size-4.5 min-h-4.5 min-w-4.5 shrink-0 accent-primary"
              />
              <span>
                <span className="block font-semibold text-fg">Randomize Port Development</span>
                <span className="block text-sm text-muted">
                  All ports, except for the 3 capitals, will have their Economic and Industrial worth
                  randomized in a fairly consistent fashion.
                </span>
              </span>
            </label>
            {randomDev ? (
              <label className="flex items-start gap-3 pl-8">
                <input
                  type="checkbox"
                  checked={flatDev}
                  onChange={(event) => setFlatDev(event.target.checked)}
                  className="mt-1 size-4.5 min-h-4.5 min-w-4.5 shrink-0 accent-primary"
                />
                <span>
                  <span className="block text-sm font-semibold text-fg">Underdeveloped World</span>
                  <span className="block text-sm text-muted">
                    All ports, including the 3 capitals, will have their Economic and Industrial worth
                    set to 50. This trumps the Randomize Port Development flag. This is a "hard-type" flag
                    that will make getting fame from investment much more difficult and can make the start very difficult.
                  </span>
                </span>
              </label>
            ) : null}
            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={efficientInvestment}
                onChange={(event) => setEfficientInvestment(event.target.checked)}
                className="mt-1 size-4.5 min-h-4.5 min-w-4.5 shrink-0 accent-primary"
              />
              <span>
                <span className="block font-semibold text-fg">Standardize Support Gain</span>
                <span className="block text-sm text-muted">
                  Investing no longer rewards repeated small investments over one lump sum.
                </span>
              </span>
            </label>
            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={relationsOn}
                onChange={(event) => setRelationsOn(event.target.checked)}
                className="mt-1 size-4.5 min-h-4.5 min-w-4.5 shrink-0 accent-primary"
              />
              <span>
                <span className="block font-semibold text-fg">Change Country Relations</span>
                <span className="block text-sm text-muted">
                  Adjust the starting friendship values between the three countries in various ways.
                </span>
              </span>
            </label>
            {relationsOn ? (
              <label className="flex flex-col gap-2 pl-8">
                <span className="text-sm font-semibold text-fg">Relations</span>
                <select
                  value={relationMode}
                  onChange={(event) => setRelationMode(event.target.value as RelationMode)}
                  className="min-h-11 rounded-lg border border-border bg-bg px-3 text-fg"
                >
                  {RELATION_MODES.map((mode) => (
                    <option value={mode.id} key={mode.id}>
                      {mode.label}
                    </option>
                  ))}
                </select>
                <span className="text-sm text-muted">{relationModeInfo.detail}</span>
              </label>
            ) : null}
            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={supportOn}
                onChange={(event) => setSupportOn(event.target.checked)}
                className="mt-1 size-4.5 min-h-4.5 min-w-4.5 shrink-0 accent-primary"
              />
              <span>
                <span className="block font-semibold text-fg">Randomize Port Allegiance</span>
                <span className="block text-sm text-muted">
                  Ports are either randomized to 0 support or 80-100 with a nation. Capitals stay at
                  100 unless otherwise noted. Note that port allegiance does not update past its
                  vanilla status until they are invested in once.
                </span>
              </span>
            </label>
            {supportOn ? (
              <label className="flex flex-col gap-2 pl-8">
                <span className="text-sm font-semibold text-fg">Support mode</span>
                <select
                  value={supportMode}
                  onChange={(event) => setSupportMode(event.target.value as SupportMode)}
                  className="min-h-11 rounded-lg border border-border bg-bg px-3 text-fg"
                >
                  {SUPPORT_MODES.map((mode) => (
                    <option value={mode.id} key={mode.id}>
                      {mode.label}
                    </option>
                  ))}
                </select>
                <span className="text-sm text-muted">{supportModeInfo.detail}</span>
              </label>
            ) : null}
            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={portLoc}
                onChange={(event) => setPortLoc(event.target.checked)}
                className="mt-1 size-4.5 min-h-4.5 min-w-4.5 shrink-0 accent-primary"
              />
              <span>
                <span className="block font-semibold text-fg">Random Port Location</span>
                <span className="block text-sm text-muted">
                  Change the location of ports! Capitals will always stay in the general European/Mediterranean
                  region, and at least one port will be in every trade region. Supply ports are not moved.
                </span>
              </span>
            </label>
            {portLoc ? (
              <>
                <label className="flex flex-col gap-2 pl-8">
                  <span className="text-sm font-semibold text-fg">Placement</span>
                  <select
                    value={portLocMode}
                    onChange={(event) => setPortLocMode(event.target.value as PortLocMode)}
                    className="min-h-11 rounded-lg border border-border bg-bg px-3 text-fg"
                  >
                    {PORT_LOC_MODES.map((mode) => (
                      <option key={mode.id} value={mode.id}>
                        {mode.label}
                      </option>
                    ))}
                  </select>
                  <span className="text-sm text-muted">{portLocModeInfo.detail}</span>
                </label>
                <label className="flex flex-col gap-2 pl-8">
                  <span className="text-sm font-semibold text-fg">Main Country's Capital Location</span>
                  <select
                    value={portCapital}
                    onChange={(event) => setPortCapital(event.target.value)}
                    className="min-h-11 rounded-lg border border-border bg-bg px-3 text-fg"
                  >
                    <option value="random">Random</option>
                    {CAPITAL_CITIES.map((city) => (
                      <option key={city} value={city}>
                        {city}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="flex items-start gap-3 pl-8">
                  <input
                    type="checkbox"
                    checked={portRename}
                    onChange={(event) => {
                      setPortRename(event.target.checked);
                      if (!event.target.checked) setPortCountries(false);
                    }}
                    className="mt-1 size-4.5 min-h-4.5 min-w-4.5 shrink-0 accent-primary"
                  />
                  <span>
                    <span className="block text-sm font-semibold text-fg">Rename Ports To New Location</span>
                    <span className="block text-sm text-muted">
                      Ports will adopt a name associated with the new area they are in, i.e. if Lisbon is
                      randomized to the zone east of Venice, it will be renamed "Trieste".
                    </span>
                  </span>
                </label>
                {portRename ? (
                  <label className="flex items-start gap-3 pl-16">
                    <input
                      type="checkbox"
                      checked={portCountries}
                      onChange={(event) => setPortCountries(event.target.checked)}
                      className="mt-1 size-4.5 min-h-4.5 min-w-4.5 shrink-0 accent-primary"
                    />
                    <span>
                      <span className="block text-sm font-semibold text-fg">
                        Rename Countries to New Capital Location
                      </span>
                      <span className="block text-sm text-muted">
                        The 3 countries in the game will be renamed to countries based on where their capital
                        is located. Some references to the original country may remain.
                      </span>
                    </span>
                  </label>
                ) : null}
              </>
            ) : null}
          </section>

          <section className="flex min-w-0 flex-col gap-3">
            <h3 className="border-b border-border pb-2 font-display text-lg text-fg">Trade</h3>
            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={zonesOn}
                onChange={(event) => setZonesOn(event.target.checked)}
                className="mt-1 size-4.5 min-h-4.5 min-w-4.5 shrink-0 accent-primary"
              />
              <span>
                <span className="block font-semibold text-fg">Randomize Trade Zones</span>
                <span className="block text-sm text-muted">
                  Reassigns the trade zones that determine each port's staple goods. This flag does
                  not affect specialty goods.
                </span>
              </span>
            </label>
            {zonesOn ? (
              <label className="flex flex-col gap-2 pl-8">
                <span className="text-sm font-semibold text-fg">Trade zones</span>
                <select
                  value={zoneMode}
                  onChange={(event) => setZoneMode(event.target.value as ZoneMode)}
                  className="min-h-11 rounded-lg border border-border bg-bg px-3 text-fg"
                >
                  {ZONE_MODES.map((mode) => (
                    <option value={mode.id} key={mode.id}>
                      {mode.label}
                    </option>
                  ))}
                </select>
                <span className="text-sm text-muted">{zoneModeInfo.detail}</span>
              </label>
            ) : null}
            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={goodsOn}
                onChange={(event) => setGoodsOn(event.target.checked)}
                className="mt-1 size-4.5 min-h-4.5 min-w-4.5 shrink-0 accent-primary"
              />
              <span>
                <span className="block font-semibold text-fg">Randomize Trade Goods</span>
                <span className="block text-sm text-muted">
                  Staple goods are always the same to the particular trade zone, while specialty goods
                  are unique to individual ports. Buy and Sell prices will change where necessary, but
                  will default to vanilla values when not changed.
                </span>
              </span>
            </label>
            {goodsOn ? (
              <>
                <label className="flex flex-col gap-2 pl-8">
                  <span className="text-sm font-semibold text-fg">Staple goods</span>
                  <select
                    value={stapleMode}
                    onChange={(event) => setStapleMode(event.target.value as StapleMode)}
                    className="min-h-11 rounded-lg border border-border bg-bg px-3 text-fg"
                  >
                    {STAPLE_MODES.map((mode) => (
                      <option value={mode.id} key={mode.id}>
                        {mode.label}
                      </option>
                    ))}
                  </select>
                  <span className="text-sm text-muted">{stapleModeInfo.detail}</span>
                </label>
                <label className="flex items-start gap-3 pl-8">
                  <input
                    type="checkbox"
                    checked={randomStapleQty}
                    onChange={(event) => setRandomStapleQty(event.target.checked)}
                    className="mt-1 size-4.5 min-h-4.5 min-w-4.5 shrink-0 accent-primary"
                  />
                  <span>
                    <span className="block font-semibold text-fg">Random Staple Good Quantity</span>
                    <span className="block text-sm text-muted">
                      Each trade zone's min and max staple good quantity will be randomized between 2
                      and 5 in an even distribution.
                    </span>
                  </span>
                </label>
                <label className="flex flex-col gap-2 pl-8">
                  <span className="text-sm font-semibold text-fg">Specialty goods</span>
                  <select
                    value={goodsMode}
                    onChange={(event) => setGoodsMode(event.target.value as GoodsMode)}
                    className="min-h-11 rounded-lg border border-border bg-bg px-3 text-fg"
                  >
                    {GOODS_MODES.map((mode) => (
                      <option value={mode.id} key={mode.id}>
                        {mode.label}
                      </option>
                    ))}
                  </select>
                  <span className="text-sm text-muted">{goodsModeInfo.detail}</span>
                </label>
              </>
            ) : null}
            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={noEconomy}
                onChange={(event) => setNoEconomy(event.target.checked)}
                className="mt-1 size-4.5 min-h-4.5 min-w-4.5 shrink-0 accent-primary"
              />
              <span>
                <span className="block font-semibold text-fg">Eliminate Economy Requirements</span>
                <span className="block text-sm text-muted">
                  Unchecked, every port's staple and specialty goods have an Economy Requirement
                  between 0 and 350 to be unlocked (at least one is always set to 0). Turning this
                  on sets all of those requirements to 0.
                </span>
              </span>
            </label>
            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={noIndustry}
                onChange={(event) => setNoIndustry(event.target.checked)}
                className="mt-1 size-4.5 min-h-4.5 min-w-4.5 shrink-0 accent-primary"
              />
              <span>
                <span className="block font-semibold text-fg">Eliminate Industry Requirements</span>
                <span className="block text-sm text-muted">
                  Eliminates any Industry requirement in buying or building ships, meaning any type
                  of ship (including Heavy Galleons) can be built in any port. This does not impact
                  Figureheads, which use Economy Requirements instead.
                </span>
              </span>
            </label>
            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={specialtyPriceLock}
                onChange={(event) => setSpecialtyPriceLock(event.target.checked)}
                className="mt-1 size-4.5 min-h-4.5 min-w-4.5 shrink-0 accent-primary"
              />
              <span>
                <span className="block font-semibold text-fg">Specialty Good Price Lock</span>
                <span className="block text-sm text-muted">
                  Prevents NPC fleets from inflating the base prices of specialty goods.
                </span>
              </span>
            </label>
            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={nerfGold}
                onChange={(event) => setNerfGold(event.target.checked)}
                className="mt-1 size-4.5 min-h-4.5 min-w-4.5 shrink-0 accent-primary"
              />
              <span>
                <span className="block font-semibold text-fg">Nerf Gold</span>
                <span className="block text-sm text-muted">
                  All buy and sell prices for gold are halved. It will still make a heavy profit when
                  traded correctly, but will not have profit possibilities that dwarf everything else
                  in the game.
                </span>
              </span>
            </label>
          </section>

          <section className="flex min-w-0 flex-col gap-3">
            <h3 className="border-b border-border pb-2 font-display text-lg text-fg">King's Quests</h3>
            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={kingQuests}
                onChange={(event) => setKingQuests(event.target.checked)}
                className="mt-1 size-4.5 min-h-4.5 min-w-4.5 shrink-0 accent-primary"
              />
              <span>
                <span className="block font-semibold text-fg">Fixed King Quests</span>
                <span className="block text-sm text-muted">
                  The promotion quests from the King are preset upon randomization and cannot be
                  changed in-game. The final quest will always launch at the "Set Final Quest" target
                  or at 25,600 Fame if unused.
                </span>
              </span>
            </label>
            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={kingSummon}
                onChange={(event) => setKingSummon(event.target.checked)}
                className="mt-1 size-4.5 min-h-4.5 min-w-4.5 shrink-0 accent-primary"
              />
              <span>
                <span className="block font-semibold text-fg">Immediate King's Summon</span>
                <span className="block text-sm text-muted">
                  The King will always seek you out the day after you achieve the fame required for
                  his next quest.
                </span>
              </span>
            </label>
            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={finalQuest}
                onChange={(event) => setFinalQuest(event.target.checked)}
                className="mt-1 size-4.5 min-h-4.5 min-w-4.5 shrink-0 accent-primary"
              />
              <span>
                <span className="block font-semibold text-fg">Set Final Quest</span>
                <span className="block text-sm text-muted">
                  Change the fame level required for the King to start offering the final quest, Save the
                  Princess. When this flag is on, this will be the only quest possible at that rank.
                </span>
              </span>
            </label>
            {finalQuest ? (
              <label className="flex flex-col gap-2 pl-8">
                <span className="sr-only">Fame required for Save the Princess</span>
                <select
                  value={finalQuestRank}
                  onChange={(event) => setFinalQuestRank(event.target.value as FinalQuestRank)}
                  className="min-h-11 rounded-lg border border-border bg-bg px-3 text-fg"
                >
                  {FINAL_QUEST_RANKS.map((rank) => (
                    <option key={rank.id} value={rank.id}>
                      {rank.label}
                    </option>
                  ))}
                </select>
              </label>
            ) : null}

            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={startAsCount}
                onChange={(event) => setStartAsCount(event.target.checked)}
                className="mt-1 size-4.5 min-h-4.5 min-w-4.5 shrink-0 accent-primary"
              />
              <span>
                <span className="block font-semibold text-fg">Pick Starting Rank</span>
                <span className="block text-sm text-muted">
                  The hero starts as the rank you select. You will only start receiving King's quests for the next rank.
                </span>
              </span>
            </label>
            {startAsCount ? (
              <label className="flex flex-col gap-2 pl-8">
                <span className="sr-only">Starting rank</span>
                <select
                  value={startRank}
                  onChange={(event) => setStartRank(event.target.value as StartRank)}
                  className="min-h-11 rounded-lg border border-border bg-bg px-3 text-fg"
                >
                  {START_RANKS.map((rank) => (
                    <option key={rank.id} value={rank.id}>
                      {rank.label}
                    </option>
                  ))}
                </select>
              </label>
            ) : null}
          </section>

          <section className="flex min-w-0 flex-col gap-3">
            <h3 className="border-b border-border pb-2 font-display text-lg text-fg">Boosts</h3>
            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={shipOn}
                onChange={(event) => setShipOn(event.target.checked)}
                className="mt-1 size-4.5 min-h-4.5 min-w-4.5 shrink-0 accent-primary"
              />
              <span>
                <span className="block font-semibold text-fg">Change Starting Ship</span>
                <span className="block text-sm text-muted">
                  Set or randomize the starting ship (no Heavy Galleons). Be careful: larger ships can
                  be very difficult to sail at the start, especially if your character's Intelligence
                  and Wisdom are low.
                </span>
              </span>
            </label>
            {shipOn ? (
              <label className="flex flex-col gap-2 pl-8">
                <span className="text-sm font-semibold text-fg">Starting ship</span>
                <select
                  value={shipMode}
                  onChange={(event) => setShipMode(event.target.value as ShipMode)}
                  className="min-h-11 rounded-lg border border-border bg-bg px-3 text-fg"
                >
                  {SHIP_MODES.map((mode) => (
                    <option key={mode.id} value={mode.id}>
                      {mode.label}
                    </option>
                  ))}
                </select>
              </label>
            ) : null}
            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={startGoldOn}
                onChange={(event) => setStartGoldOn(event.target.checked)}
                className="mt-1 size-4.5 min-h-4.5 min-w-4.5 shrink-0 accent-primary"
              />
              <span>
                <span className="block font-semibold text-fg">Adjust Starting Gold</span>
                <span className="block text-sm text-muted">
                  Give yourself a little (or a lot of) extra gold.
                </span>
              </span>
            </label>
            {startGoldOn ? (
              <label className="flex flex-col gap-2 pl-8">
                <span className="sr-only">Starting gold</span>
                <select
                  value={startGold}
                  onChange={(event) => setStartGold(event.target.value as StartGold)}
                  className="min-h-11 rounded-lg border border-border bg-bg px-3 text-fg"
                >
                  <option value="2000">2000 Gold</option>
                  <option value="10000">10000 Gold</option>
                  <option value="60000">60000 Gold</option>
                </select>
              </label>
            ) : null}
            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={telescope}
                onChange={(event) => setTelescope(event.target.checked)}
                className="mt-1 size-4.5 min-h-4.5 min-w-4.5 shrink-0 accent-primary"
              />
              <span>
                <span className="block font-semibold text-fg">Starting Telescope</span>
                <span className="block text-sm text-muted">
                  Start with the Telescope; the item that lets you find ports without having to be
                  adjacent to them. Especially useful when port locations are randomized.
                </span>
              </span>
            </label>
            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={neptuneBows}
                onChange={(event) => setNeptuneBows(event.target.checked)}
                className="mt-1 size-4.5 min-h-4.5 min-w-4.5 shrink-0 accent-primary"
              />
              <span>
                <span className="block font-semibold text-fg">Strengthened Figureheads</span>
                <span className="block text-sm text-muted">
                  All figureheads now grant the same resistance to disasters that the Neptune
                  figurehead normally gives. This is as close to "storm/seaweed" invulnerability as
                  could be programmed.
                </span>
              </span>
            </label>
            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={spoilerLog}
                onChange={(event) => setSpoilerLog(event.target.checked)}
                className="mt-1 size-4.5 min-h-4.5 min-w-4.5 shrink-0 accent-primary"
              />
              <span>
                <span className="block font-semibold text-fg">Spoiler Log</span>
                <span className="block text-sm text-muted">
                  This flag will give you most of randomized information of the seed.  Note that turning it on will change the randomization and the checksum.
                </span>
              </span>
            </label>
          </section>

          <section className="flex min-w-0 flex-col gap-3">
            <h3 className="border-b border-border pb-2 font-display text-lg text-fg">Miscellaneous</h3>
            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={earlierStart}
                onChange={(event) => setEarlierStart(event.target.checked)}
                className="mt-1 size-4.5 min-h-4.5 min-w-4.5 shrink-0 accent-primary"
              />
              <span>
                <span className="block font-semibold text-fg">Earlier Start</span>
                <span className="block text-sm text-muted">
                  Game starts on Jan 1st instead of Feb 21st.
                </span>
              </span>
            </label>
            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={fleetsOn}
                onChange={(event) => setFleetsOn(event.target.checked)}
                className="mt-1 size-4.5 min-h-4.5 min-w-4.5 shrink-0 accent-primary"
              />
              <span>
                <span className="block font-semibold text-fg">Random Starting NPC Fleet Locations</span>
                <span className="block text-sm text-muted">
                  The 20 NPC fleets will have their starting location and initial destination
                  randomized. This will not impact any future decisions they make, however.
                </span>
              </span>
            </label>
            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={richerNpcs}
                onChange={(event) => setRicherNpcs(event.target.checked)}
                className="mt-1 size-4.5 min-h-4.5 min-w-4.5 shrink-0 accent-primary"
              />
              <span>
                <span className="block font-semibold text-fg">Richer NPCs</span>
                <span className="block text-sm text-muted">
                  NPC fleets will start with more money, and generate about 3x as much over the course of the game.
                </span>
              </span>
            </label>
            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={guildShops}
                onChange={(event) => setGuildShops(event.target.checked)}
                className="mt-1 size-4.5 min-h-4.5 min-w-4.5 shrink-0 accent-primary"
              />
              <span>
                <span className="block font-semibold text-fg">Randomize Guild Shops</span>
                <span className="block text-sm text-muted">
                  The merchandise in guild shops are randomized, although they are in the same
                  quantities as in the vanilla game.
                </span>
              </span>
            </label>
            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={speedHacks}
                onChange={(event) => setSpeedHacks(event.target.checked)}
                className="mt-1 size-4.5 min-h-4.5 min-w-4.5 shrink-0 accent-primary"
              />
              <span>
                <span className="block font-semibold text-fg">Speed Hacks</span>
                <span className="block text-sm text-muted">
                  Slightly reduces the wait time at various points.
                </span>
              </span>
            </label>

            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={corrections}
                onChange={(event) => setCorrections(event.target.checked)}
                className="mt-1 size-4.5 min-h-4.5 min-w-4.5 shrink-0 accent-primary"
              />
              <span>
                <span className="block font-semibold text-fg">Corrections</span>
                <span className="block text-sm text-muted">
                  Some important locations that were misnamed are corrected. The localization for Wine
                  to Grapes has been reverted. The port of Diu has been removed from the Arabia trade
                  zone and added to the Southeast Asia zone.
                </span>
              </span>
            </label>
            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={headered}
                onChange={(event) => setHeadered(event.target.checked)}
                className="mt-1 size-4.5 min-h-4.5 min-w-4.5 shrink-0 accent-primary"
              />
              <span>
                <span className="block font-semibold text-fg">ROM has a 512-byte copier header</span>
                <span className="block text-sm text-muted">
                  If the randomization won't work on your ROM normally, try checking this flag.
                </span>
              </span>
            </label>
          </section>
        </div>

        <div className="flex flex-col gap-2 border-t border-border pt-4">
          <label htmlFor="rom" className="text-sm font-semibold text-fg">
            Optional: check your ROM
          </label>
          <input
            id="rom"
            type="file"
            accept=".smc,.sfc,.fig,application/octet-stream"
            onChange={(event) => void onRom(event.target.files?.[0])}
            className="text-sm text-muted file:mr-3 file:min-h-11 file:rounded-lg file:border-0 file:bg-bg file:px-4 file:font-semibold file:text-fg"
          />
          <p className="text-sm text-muted">
            {romNote
              ? `${fileName ? fileName + " — " : ""}${romNote.detail}`
              : "Nothing is uploaded to a server. The file is only read here to confirm the title, the mate portraits, and the main-character roster."}
          </p>
        </div>
      </section>
      {spoilerLog ? (
      <>
      <section className="flex flex-col gap-3">
        <h2 className="font-display text-2xl text-fg">Mate Information</h2>
        <div className="overflow-x-auto rounded-lg border border-border bg-surface">
          <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
            <thead className="text-muted">
              <tr>
                <th className="px-3 py-2 font-semibold">Mate</th>
                <th className="px-3 py-2 font-semibold">Portrait</th>
                {shuffleMates ? <th className="px-3 py-2 font-semibold">Name</th> : null}
                {randomStats ? (
                  <>
                    <th className="px-3 py-2 font-semibold">Class</th>
                    <th className="px-3 py-2 font-semibold">Bat</th>
                    <th className="px-3 py-2 font-semibold">Sail</th>
                    <th className="px-3 py-2 font-semibold">Cha</th>
                    <th className="px-3 py-2 font-semibold">Wis</th>
                    <th className="px-3 py-2 font-semibold">Int</th>
                    <th className="px-3 py-2 font-semibold">Cou</th>
                    <th className="px-3 py-2 font-semibold">Str</th>
                  </>
                ) : null}
                {plantPorts ? (
                  <>
                    <th className="px-3 py-2 font-semibold">Port</th>
                    <th className="px-3 py-2 font-semibold">Zone</th>
                  </>
                ) : null}
              </tr>
            </thead>
            <tbody>
              {assignments.map((row) => {
                const stats = mateRolls.find((mate) => mate.name === row.name);
                const home = matePorts.find((mate) => mate.name === row.name);
                const renamed =
                  row.givenName !== null && row.givenName !== portraitGivenName(row.fromId);
                const zone =
                  home == null
                    ? null
                    : portLoc && portMoves[home.port]?.zone != null
                      ? TRADE_ZONES[portMoves[home.port]!.zone!]
                      : corrections && home.portName === "Diu"
                        ? "Southeast Asia"
                        : home.zone;
                return (
                  <tr className="border-t border-border" key={row.fromId}>
                    <td className="px-3 py-1.5 font-semibold text-fg">{row.name}</td>
                    <td className="px-3 py-1.5 text-muted">
                      {row.fromId === row.toId ? "Same" : portraitName(row.toId)}
                    </td>
                    {shuffleMates ? (
                      <td className="px-3 py-1.5 text-muted">{renamed ? row.givenName : "—"}</td>
                    ) : null}
                    {randomStats ? (
                      stats ? (
                        <>
                          <td className="px-3 py-1.5 text-fg">{stats.archetype}</td>
                          <td className="px-3 py-1.5 text-muted">{matesLevel1 ? 1 : stats.battle}</td>
                          <td className="px-3 py-1.5 text-muted">{matesLevel1 ? 1 : stats.sailing}</td>
                          <td className="px-3 py-1.5 text-muted">{stats.charisma}</td>
                          <td className="px-3 py-1.5 text-muted">{stats.wisdom}</td>
                          <td className="px-3 py-1.5 text-muted">{stats.intelligence}</td>
                          <td className="px-3 py-1.5 text-muted">{stats.courage}</td>
                          <td className="px-3 py-1.5 text-muted">{stats.strength}</td>
                        </>
                      ) : (
                        <td className="px-3 py-1.5 text-muted" colSpan={8}>
                          —
                        </td>
                      )
                    ) : null}
                    {plantPorts ? (
                      home ? (
                        <>
                          <td className="px-3 py-1.5 text-muted">
                            {shownPortName(home.port, home.portName)}
                            {home.stays ? " · stays" : ""}
                          </td>
                          <td className="px-3 py-1.5 text-muted">{zone}</td>
                        </>
                      ) : (
                        <td className="px-3 py-1.5 text-muted" colSpan={2}>
                          —
                        </td>
                      )
                    ) : null}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
      {kingQuests ? (
        <section className="flex flex-col gap-3">
          <h2 className="font-display text-2xl text-fg">King Quests</h2>
          <ol className="flex flex-col divide-y divide-border overflow-hidden rounded-lg border border-border text-sm text-muted">
            {kingRoll.types.map((type, rank) => (
              <li className="bg-surface px-4 py-3" key={KING_RANK_LABELS[rank]!.title}>
                <span className="font-semibold text-fg">{KING_RANK_LABELS[rank]!.title}</span>
                {` · ${KING_RANK_LABELS[rank]!.fame} fame · ${kingQuestLabel(type, kingRoll.params[rank]!)}`}
              </li>
            ))}
          </ol>
        </section>
      ) : null}
      {portLoc ? (
        <section className="flex flex-col gap-3">
          <h2 className="font-display text-2xl text-fg">Port locations</h2>
          <ul className="grid grid-cols-1 gap-x-6 overflow-hidden rounded-lg border border-border sm:grid-cols-2 lg:grid-cols-3">
            {portMoves.map((move) => {
              const vanilla = PORT_NAMES[move.index] ?? "Unknown";
              const label = shownPortName(move.index, vanilla);
              return (
                <li
                  className="flex items-baseline justify-between gap-3 border-b border-border bg-surface px-4 py-2 text-sm"
                  key={move.index}
                >
                  <span className="font-semibold text-fg">{label}</span>
                  <span className="text-right text-muted">
                    {`screen ${move.screenX}, ${move.screenY} · ${move.tileX}, ${move.tileY}`}
                    {move.zone != null ? ` · ${TRADE_ZONES[move.zone]}` : ""}
                  </span>
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}
      {startPort ? (
        <section className="flex flex-col gap-3">
          <h2 className="font-display text-2xl text-fg">Starting Location</h2>
          <p className="rounded-lg border border-border bg-surface px-4 py-3 text-sm font-semibold text-fg">
            {fleetPort(heroPort.port)}
          </p>
        </section>
      ) : null}
      {fleetsOn ? (
        <section className="flex flex-col gap-3">
          <h2 className="font-display text-2xl text-fg">Where NPC fleets start</h2>
          <div className="overflow-x-auto rounded-lg border border-border bg-surface">
            <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
              <thead className="text-muted">
                <tr>
                  <th className="px-3 py-2 font-semibold">Fleet</th>
                  <th className="px-3 py-2 font-semibold">Starts</th>
                  <th className="px-3 py-2 font-semibold">Sailing toward</th>
                </tr>
              </thead>
              <tbody>
                {fleetRoll.harbors.map((harbor) => {
                  const voyage = fleetRoll.voyages[harbor.index - 1];
                  return (
                    <tr className="border-t border-border" key={harbor.index}>
                      <td className="px-3 py-1.5 font-semibold text-fg">{npcFleetName(harbor.index)}</td>
                      <td className="px-3 py-1.5 text-muted">{fleetPort(harbor.port)}</td>
                      <td className="px-3 py-1.5 text-muted">
                        {voyage ? fleetPort(voyage.port) : "—"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}
      {randomDev || supportOn ? (
        <section className="flex flex-col gap-3">
          <h2 className="font-display text-2xl text-fg">Basic Port Information</h2>
          <div className="overflow-x-auto rounded-lg border border-border bg-surface">
            <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
              <thead className="text-muted">
                <tr>
                  <th className="px-3 py-2 font-semibold">Port</th>
                  {randomDev ? (
                    <>
                      <th className="px-3 py-2 font-semibold">Eco</th>
                      <th className="px-3 py-2 font-semibold">Ind</th>
                    </>
                  ) : null}
                  {supportOn ? (
                    <>
                      <th className="px-3 py-2 font-semibold">{nations?.[0]?.country ?? "Portugal"}</th>
                      <th className="px-3 py-2 font-semibold">{nations?.[1]?.country ?? "Spain"}</th>
                      <th className="px-3 py-2 font-semibold">{nations?.[2]?.country ?? "Turkey"}</th>
                    </>
                  ) : null}
                </tr>
              </thead>
              <tbody>
                {portDev.map((port) => {
                  const allegiance = support.ports[port.index];
                  return (
                    <tr className="border-t border-border" key={port.index}>
                      <td className="px-3 py-1.5 font-semibold text-fg">
                        {shownPortName(port.index, port.name)}
                      </td>
                      {randomDev ? (
                        <>
                          <td className="px-3 py-1.5 text-muted">
                            {flatDev || port.index === ruinedDev?.index ? 50 : port.eco}
                          </td>
                          <td className="px-3 py-1.5 text-muted">
                            {flatDev || port.index === ruinedDev?.index ? 50 : port.ind}
                          </td>
                        </>
                      ) : null}
                      {supportOn && allegiance ? (
                        <>
                          <td className="px-3 py-1.5 text-muted">{allegiance.portugal}</td>
                          <td className="px-3 py-1.5 text-muted">{allegiance.spain}</td>
                          <td className="px-3 py-1.5 text-muted">{allegiance.turkey}</td>
                        </>
                      ) : null}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}
      {guildShops ? (
        <section className="flex flex-col gap-3">
          <h2 className="font-display text-2xl text-fg">Guild Shop Items</h2>
          <ul className="flex flex-col divide-y divide-border overflow-hidden rounded-lg border border-border">
            {guild
              .filter((shop) => shop.open)
              .map((shop) => (
                <li
                  className="flex flex-col gap-1 bg-surface px-4 py-3 sm:flex-row sm:items-baseline sm:justify-between"
                  key={shop.name}
                >
                  <span className="font-semibold text-fg">
                    {shownPortName(shop.index, shop.name)}
                  </span>
                  <span className="text-sm text-muted sm:text-right">
                    {shop.items.map((item) => GUILD_ITEM_NAMES[item] ?? `#${item}`).join(", ")}
                  </span>
                </li>
              ))}
          </ul>
        </section>
      ) : null}
      {goodsOn && stapleMode !== "none" ? (
        <section className="flex flex-col gap-3">
          <h2 className="font-display text-2xl text-fg">Staple Goods Information</h2>
          <div className="overflow-x-auto rounded-lg border border-border bg-surface">
            <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
              <thead className="text-muted">
                <tr>
                  <th className="px-3 py-2 font-semibold">Good</th>
                  <th className="px-3 py-2 font-semibold">Economy</th>
                  <th className="px-3 py-2 font-semibold">Buy</th>
                </tr>
              </thead>
              <tbody>
                {pricedStaples.map((zone) => {
                  const slots = zone.slots
                    .map((slot) => ({
                      ...slot,
                      label: tradeGoodLabel(slot.good, corrections),
                      economyShown: slot.economy * 50,
                    }))
                    .sort((a, b) => a.economyShown - b.economyShown || a.label.localeCompare(b.label));
                  return (
                    <Fragment key={zone.index}>
                      <tr className="border-t-4 border-primary bg-bg">
                        <td className="px-3 py-2 font-semibold text-fg" colSpan={3}>
                          {TRADE_ZONES[zone.index]}
                        </td>
                      </tr>
                      {slots.map((slot, slotIndex) => (
                        <tr className="border-t border-border" key={`${zone.index}-${slotIndex}`}>
                          <td className="px-3 py-1.5 text-muted">{slot.label}</td>
                          <td className="px-3 py-1.5 text-muted">{slot.economyShown}</td>
                          <td className="px-3 py-1.5 text-muted">
                            {appliedStapleBuy(
                              slot.buy,
                              slot.good,
                              zone.index,
                              nerfGold,
                              slot.presetSell,
                            )}
                          </td>
                        </tr>
                      ))}
                    </Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}
      {goodsOn || zonesOn ? (
        <section className="flex flex-col gap-3">
          <h2 className="font-display text-2xl text-fg">Trade Zones/Specialty Information</h2>
          <div className="overflow-x-auto rounded-lg border border-border bg-surface">
            <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
              <thead className="text-muted">
                <tr>
                  <th className="px-3 py-2 font-semibold">Port</th>
                  <th className="px-3 py-2 font-semibold">Zone</th>
                  <th className="px-3 py-2 font-semibold">Specialty</th>
                  <th className="px-3 py-2 font-semibold">Economy</th>
                  <th className="px-3 py-2 font-semibold">Buy</th>
                </tr>
              </thead>
              <tbody>
                {pricedGoods.map((port) => (
                  <tr className="border-t border-border" key={port.name}>
                    <td className="px-3 py-1.5 font-semibold text-fg">
                      {shownPortName(port.index, port.name)}
                    </td>
                    <td className="px-3 py-1.5 text-muted">{TRADE_ZONES[port.zone]}</td>
                    <td className="px-3 py-1.5 text-muted">
                      {tradeGoodLabel(port.good, corrections)}
                      {port.staple ? <span> · staple</span> : null}
                    </td>
                    <td className="px-3 py-1.5 text-muted">
                      {port.good === null ? "—" : port.economy * 50}
                    </td>
                    <td className="px-3 py-1.5 text-muted">
                      {port.good === null
                        ? "—"
                        : appliedSpecialtyBuy(port.buy, port.good, nerfGold)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}
      </>
      ) : null}
    </main>
  );
}
